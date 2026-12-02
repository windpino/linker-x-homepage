import React, { useState, useEffect, useCallback } from 'react';
import { db, auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, collection, onSnapshot, setDoc, getDoc, getDocs, query, where, orderBy } from 'firebase/firestore';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPointsSection from './components/PainPointsSection';
import ProcessFlowSection from './components/ProcessFlowSection';
import ValueSection from './components/ValueSection';
import CoreFeaturesSection from './components/CoreFeaturesSection';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import FeaturesPage from './components/FeaturesPage';
import WorkflowPage from './components/WorkflowPage';
import GuidePage from './components/GuidePage';
import SupportPage from './components/SupportPage';
import ContactPage from './components/ContactPage';
import Inquiry from './components/Inquiry';
import LoginModal from './components/LoginModal';
import SignupModal from './components/SignupModal';
import Dashboard from './components/Dashboard';
import InstallWizardModal from './components/InstallWizardModal';
import LinkerXBot from './components/LinkerXBot';

const VALID_VIEWS = ['service', 'features', 'workflow', 'guide', 'support', 'contact'];

const getInitialHashView = () => {
  const hash = (window.location.hash || '').replace('#', '').trim().toLowerCase();
  return VALID_VIEWS.includes(hash) ? hash : 'service';
};

class HomepageErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, info) {
    console.error("Homepage ErrorBoundary caught:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center text-[#0F172A] p-6">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-lg">
            <h2 className="text-xl font-bold mb-3 text-red-600">일시적인 로딩 오류가 발생했습니다</h2>
            <p className="text-xs text-slate-500 mb-6">아래 버튼을 눌러 새로고침해 주세요.</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-[#1668E8] hover:bg-[#1255C4] text-white font-bold px-6 py-2.5 rounded-xl text-sm"
            >
              새로고침
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const MainApp = () => {
  const [content, setContent] = useState({});
  const [notices, setNotices] = useState([]);
  const [agencyCategories, setAgencyCategories] = useState([]);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [prefilledContent, setPrefilledContent] = useState('');
  const [subView, setSubView] = useState(getInitialHashView);

  // Firebase Auth State & User Role
  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isInstallWizardOpen, setIsInstallWizardOpen] = useState(false);
  const [isStandaloneMode, setIsStandaloneMode] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  // Sync view state with URL hash (supports bookmarking, refresh, Back/Forward)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = (window.location.hash || '').replace('#', '').trim().toLowerCase();
      if (VALID_VIEWS.includes(hash)) {
        setSubView(hash);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Detect standalone Launch (Strictly restrict to desktop PWA; mobile browsers must always render the mobile homepage)
  useEffect(() => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');
    if (!isMobile) {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.location.search.includes('mode=standalone');
      setIsStandaloneMode(isStandalone);
    } else {
      setIsStandaloneMode(false);
    }
  }, []);

  // Monitor auth state changes with Role-based Routing
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const loginIdFromEmail = (currentUser.email || '').split('@')[0].trim().toLowerCase();
          const candidateId = loginIdFromEmail.replace(/[^a-z0-9_-]/g, '') || loginIdFromEmail;

          let companyData = null;
          if (candidateId) {
            const directSnap = await getDoc(doc(db, 'companies', candidateId));
            if (directSnap.exists()) {
              companyData = directSnap.data();
            }
          }
          if (!companyData && currentUser.uid) {
            const uidQuery = query(collection(db, 'companies'), where('uid', '==', currentUser.uid));
            const uidSnap = await getDocs(uidQuery);
            if (!uidSnap.empty) {
              companyData = uidSnap.docs[0].data();
            }
          }

          if (companyData) {
            const role = companyData.role || 'customer';
            setUserRole(role);

            if (role === 'admin' || role === 'super_admin') {
              setSubView('dashboard');
            } else {
              setSubView('support');
            }
          } else {
            setUserRole('customer');
            setSubView('support');
          }
        } catch (err) {
          console.error('Error fetching company role:', err);
          setSubView('support');
        }
      } else {
        setUserRole(null);
        setSubView(getInitialHashView());
      }
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  // Fetch CMS content and System Notices from Firebase
  useEffect(() => {
    const contentUnsub = onSnapshot(
      doc(db, 'settings', 'homepage_content'),
      (snapshot) => {
        if (snapshot.exists()) {
          setContent(snapshot.data());
        }
      },
      (error) => {
        console.warn('Firestore homepage_content load warning:', error.message);
      }
    );

    const noticesQuery = query(collection(db, 'system_notices'), orderBy('createdAt', 'desc'));
    const noticesUnsub = onSnapshot(
      noticesQuery,
      (snapshot) => {
        setNotices(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      },
      (error) => {
        console.warn('Firestore system_notices load warning:', error.message);
      }
    );

    const categoriesUnsub = onSnapshot(
      doc(db, 'settings', 'agencyCategories'),
      (snapshot) => {
        if (snapshot.exists()) {
          setAgencyCategories(snapshot.data().categories || []);
        }
      },
      (error) => {
        console.warn('Firestore agencyCategories load warning:', error.message);
      }
    );

    return () => {
      contentUnsub();
      noticesUnsub();
      categoriesUnsub();
    };
  }, []);

  const handleSubmitInquiry = async (inquiryData) => {
    try {
      await setDoc(doc(db, 'agency_inquiries', inquiryData.id), inquiryData);
      return true;
    } catch (err) {
      console.error('Error submitting inquiry:', err);
      alert('접수 처리 중 문제가 발생했습니다: ' + err.message);
      return false;
    }
  };

  const handleOpenInquiry = (topic = '') => {
    if (typeof topic === 'string' && topic !== 'general' && topic !== 'agency') {
      setPrefilledContent(topic);
    } else {
      setPrefilledContent('');
    }
    setIsInquiryOpen(true);
  };

  const handleNavigateView = useCallback((viewId) => {
    setSubView(viewId);
    if (VALID_VIEWS.includes(viewId)) {
      const targetHash = `#${viewId}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F4F7FB] flex items-center justify-center text-[#0F172A]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-[#1668E8] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-bold text-slate-500">보안 세션 확인 중...</p>
        </div>
      </div>
    );
  }

  // Standalone Mode (Desktop PWA shortcut launch): Render ERP Portal Login screen directly without URL bar
  if (isStandaloneMode) {
    return (
      <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0, overflow: 'hidden', backgroundColor: '#020617' }}>
        <iframe
          src="https://linker-x-project.vercel.app/?mode=standalone"
          title="Linker X ERP System"
          style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
          allow="fullscreen; clipboard-read; clipboard-write; camera; microphone"
        />
      </div>
    );
  }

  // Common Layout Rendering
  return (
    <div
      className={`font-sans antialiased min-h-screen flex flex-col transition-all ${
        user && subView === 'dashboard' ? 'bg-slate-950 text-white' : 'bg-white text-[#0F172A]'
      }`}
    >
      {/* Top Navigation Bar */}
      <Navbar
        activeView={subView}
        onNavigateView={handleNavigateView}
        onOpenDemo={() => handleOpenInquiry('상담 신청')}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenInstall={() => setIsInstallWizardOpen(true)}
        user={user}
        userRole={userRole}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {subView === 'dashboard' && user ? (
          <Dashboard />
        ) : subView === 'features' ? (
          <FeaturesPage onOpenDemo={() => handleOpenInquiry('주요 기능 상담 신청')} />
        ) : subView === 'workflow' ? (
          <WorkflowPage
            onOpenDemo={() => handleOpenInquiry('업무 흐름 데모 신청')}
            onNavigateView={handleNavigateView}
          />
        ) : subView === 'guide' ? (
          <GuidePage
            notices={notices}
            onOpenDemo={() => handleOpenInquiry('도입 상담 신청')}
            onNavigateView={handleNavigateView}
            onOpenInstall={() => setIsInstallWizardOpen(true)}
          />
        ) : subView === 'support' ? (
          <SupportPage
            notices={notices}
            onNavigateView={handleNavigateView}
            onOpenInstall={() => setIsInstallWizardOpen(true)}
          />
        ) : subView === 'contact' ? (
          <ContactPage onSubmitInquiry={handleSubmitInquiry} />
        ) : (
          <>
            <Hero onOpenDemo={() => handleOpenInquiry('데모 요청')} />
            <PainPointsSection />
            <ProcessFlowSection />
            <ValueSection />
            <CoreFeaturesSection />
            <CtaBanner onOpenDemo={() => handleOpenInquiry('데모 요청')} />
          </>
        )}
      </main>

      {/* Footer */}
      {subView !== 'dashboard' && (
        <Footer
          onNavigateView={handleNavigateView}
          onOpenDemo={() => handleOpenInquiry('도입 상담 신청')}
          onOpenInstall={() => setIsInstallWizardOpen(true)}
        />
      )}

      {/* Authentication Modals */}
      {isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
          onOpenSignup={() => setIsSignupOpen(true)}
        />
      )}
      {isSignupOpen && (
        <SignupModal
          onClose={() => setIsSignupOpen(false)}
          onOpenLogin={() => setIsLoginOpen(true)}
        />
      )}

      {/* Demo Request / Inquiry Modal */}
      {isInquiryOpen && (
        <Inquiry
          onClose={() => setIsInquiryOpen(false)}
          onSubmitInquiry={handleSubmitInquiry}
          initialContent={prefilledContent}
        />
      )}

      {/* Install Wizard Modal */}
      {isInstallWizardOpen && (
        <InstallWizardModal onClose={() => setIsInstallWizardOpen(false)} />
      )}

      {/* Miss Ring Chatbot */}
      {subView !== 'dashboard' && (
        <LinkerXBot onOpenInquiry={handleOpenInquiry} />
      )}
    </div>
  );
};

const App = () => (
  <HomepageErrorBoundary>
    <MainApp />
  </HomepageErrorBoundary>
);

export default App;
