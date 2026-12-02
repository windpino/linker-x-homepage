import React from 'react';
import { Salad, Croissant, Beef, FlaskConical, Truck, CheckCircle2, ArrowRight } from 'lucide-react';
import ProcessFlowSection from './ProcessFlowSection';
import CtaBanner from './CtaBanner';

const INDUSTRIES = [
  {
    icon: Salad,
    name: '신선식품 · 샐러드 · HMR',
    challenge: '짧은 유통기한과 다품종 소량 생산으로 매일 변동되는 수주·생산량 관리가 까다롭습니다.',
    solutions: [
      '수주 마감 즉시 일일 원재료 소요량(BOM) 자동 산출',
      'LOT별 유통기한 추적 및 선입선출(FEFO) 피킹 지시',
      '새벽 배송·프랜차이즈 지점별 출고 명세서 자동 발행'
    ],
    metric: '폐기 손실률 42% 감소'
  },
  {
    icon: Croissant,
    name: '베이커리 · 제과제빵',
    challenge: '배합 비율 관리와 당일 생산-당일 출고 리드타임 준수가 핵심입니다.',
    solutions: [
      '레시피(배합비) 버전 관리 및 반제품·완제품 다단계 공정 관리',
      '지점별 사전 예약 발주 취합 및 생산지시 자동 연계',
      '매장 POS 판매 데이터와 본사 생산 계획 실시간 동기화'
    ],
    metric: '전표 입력 시간 85% 단축'
  },
  {
    icon: Beef,
    name: '육가공 · 수산가공',
    challenge: '원물 중량 편차(부정형 계근)와 이력번호(축산물 이력제) 관리가 필수적입니다.',
    solutions: [
      '입고·가공 단계별 실중량(kg) 및 수율 실시간 계산',
      '축산·수산 이력번호와 LOT 번호 통합 매핑 및 라벨 출력',
      '냉동/냉장 창고 구역별 재고 현황 실시간 모니터링'
    ],
    metric: '재고 실사 오차 0.1% 이내'
  },
  {
    icon: FlaskConical,
    name: '소스 · 음료 · 건강기능식품',
    challenge: '정밀한 원부자재 투입 이력과 HACCP 품질 검사 증빙 관리가 중요합니다.',
    solutions: [
      '원부자재 LOT 투입 이력 및 공정별 품질검사(CCP) 디지털 기록',
      '단위 환산(g/kg/L/box) 자동 처리 및 안전재고 알림',
      'B2B 납품처별 맞춤 규격서 및 성적서 이력 연동'
    ],
    metric: '품질 이력 추적 10초 완료'
  },
  {
    icon: Truck,
    name: '식자재 유통 · 프랜차이즈 본사',
    challenge: '수백 개 가맹점과 거래처의 주문·오배송·미수금 정산을 정확히 통제해야 합니다.',
    solutions: [
      '거래처 전용 웹/모바일 간편 발주 및 특별 단가 자동 적용',
      '차량 코스별 상차 배차 최적화 및 현장 모바일 인수증 출력',
      '거래처별 실시간 여신·미수금·입금 내역 자동 대사'
    ],
    metric: '오배송·정산 누락 99% 차단'
  }
];

const IndustryPage = ({ onOpenDemo }) => {
  return (
    <div className="bg-white">
      {/* Sub-page Header */}
      <section className="bg-gradient-to-b from-[#F4F7FB] to-white border-b border-slate-200/70 py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-block text-xs sm:text-sm font-bold text-[#1668E8] tracking-tight mb-2">
              Industries We Serve
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-3">
              식품 제조·유통 산업군별 맞춤 ERP
            </h1>
            <p className="text-sm sm:text-base text-[#475569] font-medium max-w-2xl leading-relaxed">
              신선식품부터 육가공, 베이커리, 식자재 유통까지 업종별 현장 특성과 규제 요건을 반영해 최적의 운영 환경을 구축합니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center gap-2 bg-[#1668E8] hover:bg-[#1255C4] text-white font-bold text-sm px-6 py-3 rounded-lg shadow-sm transition-all self-start md:self-auto shrink-0"
          >
            <span>우리 업종 맞춤 상담</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* Industry Verticals Grid */}
      <section className="bg-[#F4F7FB] py-16 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.name}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-[0_6px_24px_rgba(15,23,42,0.04)] flex flex-col justify-between hover:-translate-y-0.5 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-[#E0F7F4] text-[#0D9488] flex items-center justify-center">
                        <Icon size={23} />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-blue-50 text-[#1668E8] text-xs font-bold border border-blue-100">
                        {ind.metric}
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight mb-2">
                      {ind.name}
                    </h2>
                    <p className="text-xs sm:text-[13px] text-[#64748B] font-medium leading-relaxed mb-5">
                      {ind.challenge}
                    </p>

                    <div className="space-y-2.5 border-t border-slate-100 pt-4">
                      {ind.solutions.map((sol, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 size={15} className="text-[#1668E8] shrink-0 mt-0.5" />
                          <span className="text-xs font-semibold text-[#334155] leading-snug">
                            {sol}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Custom Industry Card */}
            <div className="bg-gradient-to-br from-[#1351D8] to-[#0EA5E9] text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-md">
              <div>
                <span className="inline-block text-xs font-bold text-blue-100 uppercase tracking-wider mb-2">
                  Custom Fit
                </span>
                <h2 className="text-xl font-extrabold leading-snug mb-3">
                  우리 회사만의 특수한 공정이 있나요?
                </h2>
                <p className="text-xs sm:text-sm text-blue-50/90 leading-relaxed mb-6">
                  Linker X는 정형화된 패키지 강요 대신, 기업별 생산·출고·정산 규칙에 맞춘 독립 커스텀 기능을 설계해 드립니다.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenDemo}
                className="w-full bg-white hover:bg-blue-50 text-[#1668E8] font-bold text-sm py-3 px-5 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>맞춤형 설계 데모 요청</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ProcessFlowSection />
      <CtaBanner onOpenDemo={onOpenDemo} />
    </div>
  );
};

export default IndustryPage;
