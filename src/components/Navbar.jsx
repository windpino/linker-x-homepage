import React, { useState } from 'react';
import { Menu, X, ArrowRight, User, Download } from 'lucide-react';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import LinkerXLogo from './LinkerXLogo';
import MyDashboardModal from './MyDashboardModal';

export const NAV_ITEMS = [
  { id: 'service', label: '서비스 소개' },
  { id: 'features', label: '주요 기능' },
  { id: 'workflow', label: '업무 흐름' },
  { id: 'guide', label: '도입 안내' },
  { id: 'support', label: '고객지원' },
  { id: 'contact', label: '도입 문의' }
];

const Navbar = ({
  activeView = 'service',
  onNavigateView,
  onOpenDemo,
  onOpenLogin,
  onOpenInstall,
  user,
  userRole
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showMyDashboard, setShowMyDashboard] = useState(false);

  const handleNavClick = (viewId) => {
    setIsOpen(false);
    if (onNavigateView) {
      onNavigateView(viewId);
    }
  };

  const handleLogout = async () => {
    if (window.confirm('로그아웃 하시겠습니까?')) {
      await signOut(auth);
    }
  };

  const isAdmin = userRole === 'admin' || userRole === 'super_admin';

  return (
    <nav className="sticky top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/75 shadow-[0_1px_12px_rgba(15,23,42,0.04)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[58px]">
          {/* Left: Linker X Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('service')}
            className="flex items-center focus:outline-none shrink-0"
          >
            <LinkerXLogo variant="light" size="md" />
          </button>

          {/* Center: 6 Unified Main Menu Items */}
          <div className="hidden lg:flex items-center gap-7 h-full">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative h-full inline-flex items-center text-[15px] tracking-tight transition-colors whitespace-nowrap ${
                    isActive
                      ? 'font-bold text-[#1668E8]'
                      : 'font-semibold text-[#334155] hover:text-[#1668E8]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1668E8] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Account / Consultation CTA */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            {user ? (
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5 bg-slate-100 border border-slate-200/80 py-1.5 px-3 rounded-lg text-xs font-bold text-slate-700">
                  <User size={13} className="text-[#1668E8]" />
                  <span>{(user.email || '').split('@')[0]}</span>
                </div>
                <button
                  type="button"
                  onClick={() => (isAdmin ? handleNavClick('dashboard') : setShowMyDashboard(true))}
                  className="bg-[#1668E8] hover:bg-[#1255C4] text-white text-xs font-bold px-3.5 py-2 rounded-lg transition-colors shadow-xs"
                >
                  대시보드
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-xs font-semibold text-slate-500 hover:text-red-600 px-2 py-2 transition-colors"
                >
                  로그아웃
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onOpenLogin}
                  className="border border-slate-300 text-slate-700 hover:border-[#1668E8] hover:text-[#1668E8] rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
                >
                  로그인
                </button>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex items-center gap-1.5 bg-[#1668E8] hover:bg-[#1255C4] text-white text-sm font-bold px-5 py-2 rounded-lg shadow-[0_6px_16px_rgba(22,104,232,0.22)] transition-all hover:-translate-y-0.5"
                >
                  <span>상담 신청</span>
                  <ArrowRight size={15} />
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="메뉴 열기"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 py-5 shadow-xl">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-3 rounded-lg text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-[#1668E8]'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2.5">
            {user ? (
              <>
                <div className="text-xs font-bold text-slate-500 bg-slate-50 px-3 py-2 rounded-lg text-center">
                  접속 계정: {user.email}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    if (isAdmin) {
                      handleNavClick('dashboard');
                    } else {
                      setShowMyDashboard(true);
                    }
                  }}
                  className="w-full py-2.5 rounded-lg bg-[#1668E8] text-white text-sm font-bold"
                >
                  대시보드
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="w-full py-2.5 rounded-lg border border-slate-200 text-red-600 text-sm font-bold"
                >
                  로그아웃
                </button>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenLogin?.();
                    }}
                    className="py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:border-[#1668E8] hover:text-[#1668E8]"
                  >
                    로그인
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onOpenInstall?.();
                    }}
                    className="py-2.5 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:border-[#1668E8] hover:text-[#1668E8] inline-flex items-center justify-center gap-1.5"
                  >
                    <Download size={14} className="text-[#1668E8]" />
                    <span>앱 설치</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenDemo?.();
                  }}
                  className="w-full py-3 rounded-lg bg-[#1668E8] text-white text-sm font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <span>상담 신청</span>
                  <ArrowRight size={15} />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Client My Dashboard Modal Overlay */}
      {showMyDashboard && user && (
        <MyDashboardModal
          user={user}
          onClose={() => setShowMyDashboard(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;
