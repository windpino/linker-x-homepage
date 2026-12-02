import React from 'react';
import { Layers, Zap, ShieldCheck, BarChart3 } from 'lucide-react';

const VALUES = [
  {
    icon: Layers,
    title: '업무 통합과 효율화',
    description: '제조, 물류, 판매를 하나의 시스템으로 연결해 운영을 간소화합니다.'
  },
  {
    icon: Zap,
    title: '실시간 가시성 확보',
    description: '생산, 재고, 주문 현황을 실시간으로 확인하고 관리합니다.'
  },
  {
    icon: ShieldCheck,
    title: '안정적인 품질과 납기',
    description: '체계적인 생산·품질 관리로 일관된 품질과 정확한 납기를 지원합니다.'
  },
  {
    icon: BarChart3,
    title: '데이터 기반의 의사결정',
    description: '통합된 데이터를 바탕으로 더 빠르고 정확한 경영 판단이 가능합니다.'
  }
];

const ValueSection = () => {
  return (
    <section className="bg-[#F4F7FB] py-6 sm:py-7 border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight">
            Linker X ERP로 <span className="text-[#1668E8]">얻는 가치</span>
          </h2>
          <p className="text-sm sm:text-[15px] text-[#475569] font-medium">
            업무를 연결하고 데이터를 통합해, 식품 제조 기업의 운영을 더 효율적이고 안정적으로 만듭니다.
          </p>
        </div>

        {/* 4 Mint-Icon Value Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="text-center flex flex-col items-center">
                <div className="w-14 h-14 rounded-2xl bg-[#E0F7F4] border border-teal-200/60 text-[#0D9488] flex items-center justify-center mb-4 shadow-xs">
                  <Icon size={24} strokeWidth={2} />
                </div>
                <h3 className="text-base sm:text-[17px] font-extrabold text-[#0F172A] tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13.5px] text-[#64748B] font-medium leading-relaxed max-w-[230px]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValueSection;
