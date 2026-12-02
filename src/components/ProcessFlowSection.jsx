import React from 'react';
import { Factory, Boxes, ShoppingCart, ArrowRight } from 'lucide-react';

const PROCESS_CARDS = [
  {
    id: 'manufacturing',
    title: '제조',
    subtitle: '생산 계획부터 실적, 품질까지',
    image: '/images/step_manufacturing.jpg',
    icon: Factory
  },
  {
    id: 'logistics',
    title: '물류',
    subtitle: '입고, 재고, 피킹, 출고를 효율적으로',
    image: '/images/step_logistics.jpg',
    icon: Boxes
  },
  {
    id: 'sales',
    title: '판매',
    subtitle: '수주부터 납품, 매출 관리까지',
    image: '/images/step_sales.jpg',
    icon: ShoppingCart
  }
];

const ProcessFlowSection = () => {
  return (
    <section className="bg-white py-6 sm:py-7 border-b border-slate-200/70">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text Intro */}
          <div className="lg:col-span-3">
            <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight leading-snug mb-4">
              제조·물류·판매를
              <br />
              하나로 <span className="text-[#1668E8]">연결</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] font-medium leading-relaxed">
              생산에서 출고, 판매까지 이어지는
              <br />
              식품 제조 비즈니스의 전 과정을
              <br />
              Linker X ERP로 유기적으로 관리합니다.
            </p>
          </div>

          {/* Right 3 Photo Flow Cards */}
          <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {PROCESS_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={card.id} className="relative flex flex-col">
                  <div className="bg-white rounded-xl border border-slate-200/80 shadow-[0_8px_24px_rgba(15,23,42,0.05)] overflow-hidden flex-1 flex flex-col group">
                    <div className="h-40 sm:h-44 overflow-hidden bg-slate-100">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 sm:p-5 flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#1668E8] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={18} strokeWidth={2} />
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-[#0F172A] mb-0.5">
                          {card.title}
                        </h3>
                        <p className="text-xs text-[#64748B] font-medium leading-snug">
                          {card.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Connector circular arrow badge between cards on desktop */}
                  {idx < PROCESS_CARDS.length - 1 && (
                    <div className="hidden md:flex absolute -right-5 top-[44%] -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#0EA5E9] text-white items-center justify-center shadow-md border-2 border-white">
                      <ArrowRight size={15} strokeWidth={2.5} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessFlowSection;
