import React, { useState } from 'react';
import { Factory, Boxes, ShoppingCart, BarChart3, ShieldCheck } from 'lucide-react';
import { InteractiveErpShowcase } from './ErpMockupWindow';

export const CORE_MODULE_TABS = [
  {
    id: 'production',
    title: '생산 관리',
    description: '생산 계획, 지시, 실적, 품질까지 통합 관리',
    icon: Factory
  },
  {
    id: 'inventory',
    title: '재고·물류 관리',
    description: '원자재 입고부터 재고, 출고, 배송까지 효율화',
    icon: Boxes
  },
  {
    id: 'sales',
    title: '판매 관리',
    description: '수주, 출고, 납품, 매출, 거래처 관리',
    icon: ShoppingCart
  },
  {
    id: 'purchase',
    title: '구매 관리',
    description: '필요 자재의 발주, 입고, 단가 및 공급처 관리',
    icon: BarChart3
  },
  {
    id: 'quality',
    title: '품질 관리',
    description: '검사, 이력, 기준 관리로 안정적인 품질 운영',
    icon: ShieldCheck
  }
];

const CoreFeaturesSection = () => {
  const [activeTab, setActiveTab] = useState('production');

  return (
    <section className="bg-white py-6 sm:py-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight">
            주요 기능 한눈에 보기
          </h2>
          <p className="text-sm sm:text-[15px] text-[#475569] font-medium">
            식품 제조 기업에 최적화된 ERP 기능으로, 일하는 방식을 더 스마트하게 바꿉니다.
          </p>
        </div>

        {/* Interactive Split: Left ERP Mockup + Right 5 Module Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <InteractiveErpShowcase activeTab={activeTab} onSelectTab={setActiveTab} />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            {CORE_MODULE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative w-full text-left rounded-xl p-4 sm:p-5 transition-all flex items-center gap-4 border ${
                    isActive
                      ? 'bg-[#EEF5FF] border-blue-200/80 shadow-xs'
                      : 'bg-white border-transparent hover:bg-slate-50 hover:border-slate-200/80'
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[#1668E8]" />
                  )}

                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-white text-[#1668E8] shadow-xs border border-blue-100'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0">
                    <div
                      className={`text-base font-extrabold tracking-tight ${
                        isActive ? 'text-[#0F172A]' : 'text-[#334155]'
                      }`}
                    >
                      {tab.title}
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#64748B] font-medium mt-0.5 truncate">
                      {tab.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreFeaturesSection;
