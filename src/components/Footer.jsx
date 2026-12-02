import React, { useState } from 'react';
import { ArrowRight, Phone, Mail, X } from 'lucide-react';
import LinkerXLogo from './LinkerXLogo';

const Footer = ({ onNavigateView, onOpenDemo, onOpenInstall }) => {
  const [policyModal, setPolicyModal] = useState(null); // 'privacy' | 'terms' | null

  return (
    <footer className="bg-[#0D1526] text-slate-400">
      <div className="max-w-[1280px] mx-auto px-6 py-6">
        {/* Top Multi-Column Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-5 border-b border-slate-800/80">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <button
              type="button"
              onClick={() => onNavigateView?.('service')}
              className="text-left focus:outline-none"
            >
              <LinkerXLogo variant="dark" size="md" />
            </button>
            <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed max-w-xs">
              기업의 핵심 업무를 하나로 연결하는
              <br />
              B2B ERP, Linker X
            </p>
          </div>

          {/* Link Columns */}
          <div className="md:col-span-5 grid grid-cols-3 gap-6 text-xs sm:text-[13px]">
            <div>
              <h4 className="text-white font-bold mb-3">제품</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView?.('service')}
                    className="hover:text-white transition-colors"
                  >
                    서비스 소개
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView?.('features')}
                    className="hover:text-white transition-colors"
                  >
                    주요 기능
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView?.('workflow')}
                    className="hover:text-white transition-colors"
                  >
                    업무 흐름
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-3">도입 안내</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView?.('guide')}
                    className="hover:text-white transition-colors"
                  >
                    도입 절차
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView?.('guide')}
                    className="hover:text-white transition-colors"
                  >
                    제품 시연
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView?.('contact')}
                    className="hover:text-white transition-colors"
                  >
                    도입 문의
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-3">고객지원</h4>
              <ul className="space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView?.('support')}
                    className="hover:text-white transition-colors"
                  >
                    고객지원 홈
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateView?.('support')}
                    className="hover:text-white transition-colors"
                  >
                    자주 묻는 질문
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenInstall?.()}
                    className="hover:text-white transition-colors"
                  >
                    앱 설치 안내
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Action & Contact Column */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigateView?.('contact')}
              className="inline-flex items-center gap-2 border border-slate-600 hover:border-white text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              <span>도입 문의</span>
              <ArrowRight size={15} />
            </button>

            <div className="space-y-1.5 text-xs md:text-right">
              <div className="inline-flex items-center gap-2 text-slate-300 font-medium md:justify-end">
                <Phone size={13} className="text-[#38BDF8]" />
                <span>1588-2220 (평일 09:00 ~ 17:00 · 점심 12:00 ~ 13:30)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 md:justify-end">
                <Mail size={13} className="text-[#38BDF8]" />
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="hover:text-white transition-colors"
                >
                  1:1 빠른 상담 신청하기
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Linker X. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="hover:text-slate-300 transition-colors"
            >
              개인정보처리방침
            </button>
            <span className="text-slate-700">|</span>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="hover:text-slate-300 transition-colors"
            >
              이용약관
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {policyModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="bg-white text-[#0F172A] max-w-lg w-full rounded-2xl p-6 sm:p-7 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h3 className="text-lg font-extrabold">
                {policyModal === 'privacy' ? '개인정보처리방침' : '서비스 이용약관'}
              </h3>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed space-y-3 max-h-80 overflow-y-auto pr-1">
              {policyModal === 'privacy' ? (
                <>
                  <p>
                    Linker X(이하 &quot;회사&quot;)는 데모 요청 및 도입 상담 접수를 위해 최소한의
                    담당자 정보(회사명, 성함, 연락처, 이메일)를 수집·이용합니다.
                  </p>
                  <p>
                    수집된 정보는 서비스 데모 안내, 맞춤형 ERP 구축 상담 및 고객지원 목적 외에는
                    사용되지 않으며, 관련 법령에 따라 안전하게 암호화하여 보관됩니다.
                  </p>
                  <p>문의처: 1588-2220</p>
                </>
              ) : (
                <>
                  <p>
                    본 약관은 Linker X가 제공하는 B2B 통합 ERP 서비스 및 관련 웹 포털의 이용 조건과
                    절차를 규정합니다.
                  </p>
                  <p>
                    기업별 맞춤형 ERP 계정 및 데이터는 독립된 보안 환경에서 운영되며, 시스템
                    유지보수 및 기술 지원은 계약된 SLA 기준에 따라 제공됩니다.
                  </p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="px-5 py-2 rounded-lg bg-[#1668E8] text-white text-xs font-bold hover:bg-[#1255C4]"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
