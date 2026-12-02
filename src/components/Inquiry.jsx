import React, { useState } from 'react';
import { X, Send, Building2, User, Phone, Mail, MessageSquare, Sparkles } from 'lucide-react';

const Inquiry = ({ onClose, onSubmitInquiry, initialContent = '' }) => {
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [applicantName, setApplicantName] = useState('');
  const [contact, setContact] = useState('');
  const [content, setContent] = useState(initialContent);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !companyName || !applicantName || !contact) {
      alert('이메일, 회사명, 담당자명, 연락처는 필수 입력 항목입니다.');
      return;
    }

    setIsLoading(true);
    try {
      const data = {
        id: String(Date.now()),
        type: 'general',
        companyName,
        ceoName: applicantName,
        email,
        contact,
        password: '',
        category: '데모 요청',
        content,
        status: 'received',
        appliedAt: new Date().toISOString()
      };

      const success = await onSubmitInquiry(data);
      if (success) {
        alert('데모 요청이 접수되었습니다!\n담당자가 영업일 기준 24시간 내 연락드리겠습니다.');
        onClose();
      }
    } catch (err) {
      console.error(err);
      alert('제출 처리 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(15,23,42,0.6)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-[0_25px_60px_-15px_rgba(15,23,42,0.3)] overflow-hidden border border-slate-200/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Blue-Cyan Brand Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#1351D8] via-[#1668E8] to-[#0EA5E9]" />

        {/* Header */}
        <div className="px-7 pt-7 pb-5 border-b border-slate-100 bg-[#F8FAFC] relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 text-slate-400 hover:text-slate-800 p-2 rounded-xl hover:bg-slate-100 transition-colors"
            aria-label="닫기"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-3.5">
            <div className="bg-gradient-to-tr from-[#1668E8] to-[#0EA5E9] p-2.5 rounded-xl text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-[#0F172A] tracking-tight">
                Linker X 데모 요청
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                식품 제조·물류 통합 ERP 1:1 라이브 시연 신청
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-7 py-6 space-y-4 bg-white">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">
              이메일 <span className="text-[#1668E8]">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-slate-200 focus:border-[#1668E8] focus:bg-white rounded-xl py-3 pl-10 pr-4 text-[#0F172A] text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                placeholder="name@company.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">
              회사명 <span className="text-[#1668E8]">*</span>
            </label>
            <div className="relative">
              <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-slate-200 focus:border-[#1668E8] focus:bg-white rounded-xl py-3 pl-10 pr-4 text-[#0F172A] text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                placeholder="회사명 또는 상호를 입력하세요"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">
                담당자명 <span className="text-[#1668E8]">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-slate-200 focus:border-[#1668E8] focus:bg-white rounded-xl py-3 pl-10 pr-3 text-[#0F172A] text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  placeholder="성함"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1.5">
                연락처 <span className="text-[#1668E8]">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-slate-200 focus:border-[#1668E8] focus:bg-white rounded-xl py-3 pl-10 pr-3 text-[#0F172A] text-sm font-medium outline-none transition-all placeholder:text-slate-400"
                  placeholder="010-0000-0000"
                  required
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1.5">
              요청사항 / 관심 모듈
            </label>
            <div className="relative">
              <MessageSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={3}
                className="w-full bg-[#F8FAFC] border border-slate-200 focus:border-[#1668E8] focus:bg-white rounded-xl py-3 pl-10 pr-4 text-[#0F172A] text-sm font-medium outline-none transition-all resize-none placeholder:text-slate-400"
                placeholder="관심 있는 기능이나 희망 시연 일정을 입력해 주세요."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#1668E8] hover:bg-[#1255C4] disabled:opacity-60 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(22,104,232,0.25)] transition-all text-sm"
          >
            <Send className="h-4 w-4" />
            <span>{isLoading ? '신청서 전송 중...' : '데모 요청 접수하기'}</span>
          </button>

          <p className="text-center text-[11px] text-slate-400 font-medium">
            입력하신 정보는 상담 및 데모 안내 목적으로만 안전하게 사용됩니다.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Inquiry;
