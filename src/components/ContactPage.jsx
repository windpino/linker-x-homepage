import React, { useState, useRef } from 'react';
import {
  FileText,
  Phone,
  Calendar,
  Layers,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ClipboardCheck,
  BarChart3,
  Users,
  Boxes,
  X
} from 'lucide-react';

const INTEREST_OPTIONS = [
  '회계/재무',
  '영업/수주',
  '구매/발주',
  '재고/물류',
  '생산/제조',
  '인사/급여'
];

const POST_INQUIRY_STEPS = [
  {
    icon: FileText,
    title: '문의 접수',
    desc: '도입 문의 내용을 확인합니다.'
  },
  {
    icon: Phone,
    title: '담당자 연락',
    desc: '전문 컨설턴트가 빠르게 연락드립니다.'
  },
  {
    icon: Calendar,
    title: '상담 진행',
    desc: '우리 회사에 맞는 구성과 도입 방안을 상담합니다.'
  },
  {
    icon: Layers,
    title: '제안 안내',
    desc: '상담 내용을 바탕으로 최적의 도입 제안을 안내해 드립니다.'
  }
];

const CONTACT_FAQS = [
  {
    id: 1,
    q: '어떤 기업이 Linker X를 도입하면 좋을까요?',
    a: '수기 전표나 엑셀로 주문·재고·출고를 관리하고 있거나, 영업·물류·생산·정산 데이터가 따로 움직여 실시간 파악이 어려운 중소·중견 제조 및 유통 기업에 특히 효과적입니다.'
  },
  {
    id: 2,
    q: 'ERP 도입까지 보통 어느 정도 기간이 걸리나요?',
    a: '표준 구성 기준 평균 1~2주 내 기초 데이터 이관과 실무자 교육을 마치고 즉시 운영을 시작할 수 있습니다.'
  },
  {
    id: 3,
    q: '우리 회사에 맞게 기능을 구성할 수 있나요?',
    a: '네. 필요한 핵심 모듈만 먼저 도입하거나, 기업별 단가 체계·상차 배차·전표 양식에 맞춘 커스터마이징 구성이 가능합니다.'
  },
  {
    id: 4,
    q: '도입 후에도 지속적인 지원을 받을 수 있나요?',
    a: '도입 이후에도 전담 고객지원 데스크와 1:1 원격 지원, 정기 업데이트를 통해 안정적인 운영을 도와드립니다.'
  }
];

const ContactPage = ({ onSubmitInquiry }) => {
  const companyInputRef = useRef(null);
  const [companyName, setCompanyName] = useState('');
  const [applicantName, setApplicantName] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [selectedModules, setSelectedModules] = useState([]);
  const [otherChecked, setOtherChecked] = useState(false);
  const [otherText, setOtherText] = useState('');
  const [content, setContent] = useState('');
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaqId, setOpenFaqId] = useState(null);

  const toggleModule = (mod) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((item) => item !== mod) : [...prev, mod]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!companyName.trim() || !applicantName.trim() || !contact.trim() || !email.trim()) {
      alert('회사명, 담당자명, 연락처, 이메일을 모두 입력해 주세요.');
      return;
    }
    const chosen = [...selectedModules];
    if (otherChecked && otherText.trim()) {
      chosen.push(`기타(${otherText.trim()})`);
    } else if (otherChecked) {
      chosen.push('기타');
    }
    if (chosen.length === 0) {
      alert('관심 기능을 하나 이상 선택해 주세요.');
      return;
    }
    if (!content.trim()) {
      alert('문의 내용을 입력해 주세요.');
      return;
    }
    if (!agreePrivacy) {
      alert('개인정보 수집 및 이용에 동의해 주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      const data = {
        id: 'contact_' + Date.now(),
        type: 'general',
        companyName: companyName.trim(),
        ceoName: applicantName.trim(),
        email: email.trim(),
        contact: contact.trim(),
        password: '',
        category: chosen.join(', '),
        content: `[관심 기능: ${chosen.join(', ')}]\n${content.trim()}`,
        status: 'received',
        appliedAt: new Date().toISOString()
      };
      const success = await onSubmitInquiry(data);
      if (success) {
        setSubmitted(true);
        setCompanyName('');
        setApplicantName('');
        setContact('');
        setEmail('');
        setSelectedModules([]);
        setOtherChecked(false);
        setOtherText('');
        setContent('');
        setAgreePrivacy(false);
      }
    } catch (err) {
      console.error('ContactPage submit error:', err);
      alert('접수 처리 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      companyInputRef.current?.focus();
    }, 350);
  };

  return (
    <div className="bg-white">
      {/* 1. Split Hero + Elevated Inquiry Card (Image 3) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F2F7FF] via-[#F9FBFF] to-[#E6F2FF] border-b border-slate-200/70 py-6 sm:py-8">
        <div className="pointer-events-none absolute -left-24 bottom-0 w-[420px] h-[300px] rounded-full bg-[#38BDF8]/15 blur-3xl" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Title & Hub Diagram */}
          <div className="lg:col-span-5">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100/70 text-[#1668E8] text-xs font-bold mb-4">
              도입 문의
            </span>
            <h1 className="text-3xl sm:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-[1.22] mb-4">
              링커엑스 도입을
              <br />
              상담해 보세요.
            </h1>
            <p className="text-sm sm:text-[15px] text-[#475569] font-medium leading-relaxed mb-8">
              우리 회사에 맞는 ERP, 전문가와 함께
              <br />
              가장 효율적인 도입 방안을 상담해 드립니다.
              <br />
              지금 간편하게 문의하고, Linker X로
              <br />
              업무의 연결과 성장을 시작하세요.
            </p>

            {/* Connected X Hub Visual */}
            <div className="relative w-full max-w-[360px] h-[250px] mx-auto lg:mx-0 flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 360 250" fill="none">
                <path d="M55 70 Q115 95 180 125" stroke="#93C5FD" strokeWidth="2" />
                <path d="M180 125 Q235 80 285 45" stroke="#5EEAD4" strokeWidth="2" />
                <path d="M180 125 Q255 125 305 130" stroke="#7DD3FC" strokeWidth="2" />
                <path d="M180 125 Q220 185 265 215" stroke="#93C5FD" strokeWidth="2" />
                <path d="M180 125 Q115 170 75 205" stroke="#5EEAD4" strokeWidth="2" />
              </svg>

              {/* Center X Card */}
              <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-br from-[#1668E8] to-[#0EA5E9] shadow-[0_16px_38px_rgba(22,104,232,0.35)] flex items-center justify-center">
                <svg width="42" height="42" viewBox="0 0 36 36" fill="none">
                  <path d="M5 6H12.5L19 15L15 20L5 6Z" fill="#FFFFFF" />
                  <path d="M16.5 15.5L20.5 20.5L31 30H23.5L16.5 20.5V15.5Z" fill="#BAE6FD" />
                  <path d="M23.5 6H31L12.5 30H5L23.5 6Z" fill="#FFFFFF" opacity="0.92" />
                </svg>
              </div>

              {/* 5 Satellite Icons */}
              <div className="absolute left-6 top-10 w-11 h-11 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-[#1668E8]">
                <Layers size={19} />
              </div>
              <div className="absolute right-12 top-3 w-11 h-11 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-[#1668E8]">
                <BarChart3 size={19} />
              </div>
              <div className="absolute right-3 top-24 w-11 h-11 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-[#0D9488]">
                <Users size={19} />
              </div>
              <div className="absolute right-16 bottom-3 w-11 h-11 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-[#1668E8]">
                <Boxes size={19} />
              </div>
              <div className="absolute left-10 bottom-4 w-11 h-11 rounded-xl bg-white shadow-md border border-slate-100 flex items-center justify-center text-[#0D9488]">
                <ClipboardCheck size={19} />
              </div>
            </div>
          </div>

          {/* Right Column: Elevated White Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-9 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)]">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#E0F7F4] text-[#0D9488] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={32} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#0F172A]">
                    도입 상담 신청이 접수되었습니다
                  </h2>
                  <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                    입력하신 연락처와 이메일로 전문 컨설턴트가 빠르게 연락드려 맞춤형 ERP 구성 및 도입 일정을 안내해 드리겠습니다.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-[#1668E8] text-white text-sm font-bold hover:bg-[#1255C4] transition-colors"
                  >
                    추가 문의 작성하기
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="mb-5">
                    <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
                      도입 상담 문의
                    </h2>
                    <p className="text-xs sm:text-[13px] text-[#64748B] font-medium mt-1">
                      아래 내용을 입력해 주시면, 전문 컨설턴트가 빠르게 연락드려 상담을 진행해 드립니다.
                    </p>
                  </div>

                  {/* Row 1: 회사명 */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4">
                    <label className="sm:col-span-3 text-xs sm:text-[13px] font-bold text-[#0F172A]">
                      회사명 <span className="text-red-500">*</span>
                    </label>
                    <input
                      ref={companyInputRef}
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="회사명을 입력해 주세요."
                      className="sm:col-span-9 w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#1668E8] focus:bg-white transition-all"
                    />
                  </div>

                  {/* Row 2: 담당자명 */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4">
                    <label className="sm:col-span-3 text-xs sm:text-[13px] font-bold text-[#0F172A]">
                      담당자명 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="담당자명을 입력해 주세요."
                      className="sm:col-span-9 w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#1668E8] focus:bg-white transition-all"
                    />
                  </div>

                  {/* Row 3: 연락처 */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4">
                    <label className="sm:col-span-3 text-xs sm:text-[13px] font-bold text-[#0F172A]">
                      연락처 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="연락처를 입력해 주세요. (예: 010-0000-0000)"
                      className="sm:col-span-9 w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#1668E8] focus:bg-white transition-all"
                    />
                  </div>

                  {/* Row 4: 이메일 */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4">
                    <label className="sm:col-span-3 text-xs sm:text-[13px] font-bold text-[#0F172A]">
                      이메일 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="이메일을 입력해 주세요."
                      className="sm:col-span-9 w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0F172A] outline-none focus:border-[#1668E8] focus:bg-white transition-all"
                    />
                  </div>

                  {/* Row 5: 관심 기능 (Multi-Checkboxes) */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 items-start gap-2 sm:gap-4 pt-1">
                    <label className="sm:col-span-3 text-xs sm:text-[13px] font-bold text-[#0F172A] pt-1">
                      관심 기능 <span className="text-red-500">*</span>
                    </label>
                    <div className="sm:col-span-9 space-y-2.5">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                        {INTEREST_OPTIONS.map((opt) => (
                          <label
                            key={opt}
                            className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#334155] cursor-pointer select-none"
                          >
                            <input
                              type="checkbox"
                              checked={selectedModules.includes(opt)}
                              onChange={() => toggleModule(opt)}
                              className="rounded border-slate-300 text-[#1668E8] focus:ring-[#1668E8]"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <label className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#334155] cursor-pointer select-none shrink-0">
                          <input
                            type="checkbox"
                            checked={otherChecked}
                            onChange={(e) => setOtherChecked(e.target.checked)}
                            className="rounded border-slate-300 text-[#1668E8]"
                          />
                          <span>기타 (직접 입력)</span>
                        </label>
                        <input
                          type="text"
                          value={otherText}
                          onChange={(e) => {
                            setOtherText(e.target.value);
                            if (e.target.value && !otherChecked) setOtherChecked(true);
                          }}
                          placeholder="관심 있는 기능을 입력해 주세요."
                          className="flex-1 min-w-[180px] bg-[#F8FAFC] border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-[#0F172A] outline-none focus:border-[#1668E8] focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 6: 문의 내용 */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 items-start gap-2 sm:gap-4 pt-1">
                    <label className="sm:col-span-3 text-xs sm:text-[13px] font-bold text-[#0F172A] pt-2">
                      문의 내용 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="도입 배경, 현재 운영 방식, 궁금한 점 등을 자유롭게 남겨 주세요."
                      className="sm:col-span-9 w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0F172A] outline-none focus:border-[#1668E8] focus:bg-white transition-all resize-none"
                    />
                  </div>

                  {/* Row 7: Privacy Consent */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4">
                    <div className="hidden sm:block sm:col-span-3" />
                    <div className="sm:col-span-9 flex items-center justify-between gap-3">
                      <label className="inline-flex items-center gap-2 text-xs text-slate-600 font-medium cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={agreePrivacy}
                          onChange={(e) => setAgreePrivacy(e.target.checked)}
                          className="rounded border-slate-300 text-[#1668E8]"
                        />
                        <span>(필수) 개인정보 수집 및 이용에 동의합니다.</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowPrivacyModal(true)}
                        className="text-xs text-slate-500 hover:text-[#1668E8] font-semibold inline-flex items-center gap-0.5 shrink-0"
                      >
                        <span>자세히 보기</span>
                        <ChevronRight size={13} />
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 pt-2">
                    <div className="hidden sm:block sm:col-span-3" />
                    <div className="sm:col-span-9">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#1668E8] hover:bg-[#1255C4] disabled:opacity-60 text-white font-bold text-sm sm:text-[15px] py-3.5 rounded-xl flex items-center justify-center gap-1.5 shadow-[0_8px_22px_rgba(22,104,232,0.24)] transition-all"
                      >
                        <span>{isSubmitting ? '접수 중...' : '도입 상담 신청하기'}</span>
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Post-Inquiry Process ("문의 후, 이렇게 진행됩니다.") */}
      <section className="bg-white py-6 sm:py-7 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#0F172A] tracking-tight leading-snug mb-3">
              문의 후,
              <br />
              이렇게 진행됩니다.
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-medium leading-relaxed">
              간단한 문의만으로도
              <br />
              도입 상담부터 맞춤 제안까지,
              <br />
              체계적으로 안내해 드립니다.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {POST_INQUIRY_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-blue-100 text-[#1668E8] flex items-center justify-center mb-3">
                    <Icon size={21} />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#0F172A] mb-1">{step.title}</h3>
                  <p className="text-xs text-[#64748B] font-medium leading-relaxed">{step.desc}</p>
                  {idx < POST_INQUIRY_STEPS.length - 1 && (
                    <ChevronRight
                      size={16}
                      className="hidden lg:block absolute -right-3 top-4 text-slate-300"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Split FAQ Section ("자주 묻는 질문") */}
      <section className="bg-[#F4F7FB] py-6 sm:py-7">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 mb-6">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight mb-2">
              자주 묻는 질문
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-medium leading-relaxed">
              도입 상담 전, 많이 궁금해하시는 내용을
              <br />
              확인해 보세요.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-2.5">
            {CONTACT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-bold text-[#0F172A]">{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp size={16} className="text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown size={16} className="text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-2 text-xs sm:text-[13px] text-[#475569] leading-relaxed border-t border-slate-100 bg-[#F8FAFC]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Bottom Soft Blue Banner */}
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#EEF5FF] via-[#EFF8FF] to-[#DFEEFF] border border-blue-100 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
              지금, Linker X로
              <br />
              업무를 더 유기적으로 연결해 보세요.
            </h3>
            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex items-center gap-1.5 bg-[#1668E8] hover:bg-[#1255C4] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition-colors shrink-0"
            >
              <span>도입 문의하기</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* Privacy Detail Modal */}
      {showPrivacyModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowPrivacyModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-extrabold text-[#0F172A]">
                개인정보 수집 및 이용 안내
              </h3>
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>
            <div className="text-xs text-slate-600 leading-relaxed space-y-2.5 mb-5">
              <p>
                <strong>1. 수집 항목:</strong> 회사명, 담당자명, 연락처, 이메일, 관심 기능 및 문의 내용
              </p>
              <p>
                <strong>2. 이용 목적:</strong> Linker X ERP 도입 상담, 데모 시연 안내 및 맞춤형 제안서 발송
              </p>
              <p>
                <strong>3. 보유 기간:</strong> 상담 목적 달성 후 관련 법령에 따라 안전하게 파기됩니다.
              </p>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setAgreePrivacy(true);
                  setShowPrivacyModal(false);
                }}
                className="px-4 py-2 rounded-lg bg-[#1668E8] text-white text-xs font-bold hover:bg-[#1255C4]"
              >
                동의하고 닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactPage;
