import React, { useState } from 'react';
import {
  FileText,
  Truck,
  PackageCheck,
  Receipt,
  ChevronRight,
  Check,
  Search,
  Bell,
  User,
  Home,
  ShoppingBag,
  Boxes,
  LayoutDashboard,
  Plus,
  Calendar
} from 'lucide-react';
import LinkerXLogo from './LinkerXLogo';

const FLOW_STAGES = [
  { id: '01', label: '주문', desc: '거래처 주문 접수 및 관리', icon: FileText, tone: 'bg-blue-50 text-[#1668E8]' },
  { id: '02', label: '상차', desc: '출고 지시 및 상차 처리', icon: Truck, tone: 'bg-sky-50 text-[#0284C7]' },
  { id: '03', label: '배송', desc: '배송 진행 및 도착 확인', icon: PackageCheck, tone: 'bg-cyan-50 text-[#0891B2]' },
  { id: '04', label: '전표', desc: '매출 전표 자동 생성', icon: Receipt, tone: 'bg-emerald-50 text-[#0D9488]' }
];

const INITIAL_ORDERS = [
  { no: 'SO-250124-001', client: '한빛유통', due: '2025-01-27', qty: '320', status: '확정' },
  { no: 'SO-250124-002', client: '대성식품', due: '2025-01-27', qty: '180', status: '확정' }
];

const pillClass = (status) => {
  if (['상차완료', '도착완료', '전표생성', '정상'].includes(status)) {
    return 'bg-emerald-50 text-emerald-600 border border-emerald-200/80';
  }
  if (['주의', '준비중'].includes(status)) {
    return 'bg-amber-50 text-amber-600 border border-amber-200/80';
  }
  if (status === '부족') {
    return 'bg-red-50 text-red-500 border border-red-200/80';
  }
  return 'bg-blue-50 text-[#1668E8] border border-blue-200/80';
};

const WorkflowPage = ({ onOpenDemo, onNavigateView }) => {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [orderToast, setOrderToast] = useState('');
  const [activeDashStage, setActiveDashStage] = useState('주문');
  const [dashSummaryNote, setDashSummaryNote] = useState('진행중 주문 18건 · 당일 출고 예정 12건');

  const handleAddSampleOrder = () => {
    const nextIdx = orders.length + 1;
    const newOrder = {
      no: `SO-250124-00${nextIdx}`,
      client: nextIdx % 2 === 1 ? '나무마트' : '프레시푸드',
      due: '2025-01-28',
      qty: String(140 + nextIdx * 20),
      status: '확정'
    };
    setOrders((prev) => [...prev.slice(-3), newOrder]);
    setOrderToast(`신규 주문 ${newOrder.no} (${newOrder.client})가 등록되어 출고·재고로 자동 연계되었습니다.`);
    setTimeout(() => setOrderToast(''), 3000);
  };

  const scrollToStage = (stageId) => {
    const el = document.getElementById(`workflow-step-${stageId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const dashBars = [32, 46, 40, 56, 48, 66, 74, 82, 88, 96];

  return (
    <div className="bg-white">
      {/* 1. Hero Section (Image 4) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F7FAFF] via-[#FFFFFF] to-[#EBF3FF] border-b border-slate-200/70">
        <div className="pointer-events-none absolute -right-28 top-12 w-[560px] h-[360px] -rotate-12 rounded-full bg-gradient-to-r from-[#38BDF8]/20 to-[#1668E8]/15 blur-3xl" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <span className="inline-block text-sm font-bold text-[#1668E8] tracking-tight mb-3">
                Linker X ERP
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-[1.2] mb-5">
                주문부터 전표까지
                <br />
                하나의 흐름
              </h1>
              <p className="text-sm sm:text-base text-[#475569] font-medium leading-relaxed mb-8 max-w-md">
                영업, 물류, 회계를 하나로 연결해
                <br />
                주문부터 상차, 배송, 전표까지 끊김 없는 업무 흐름을 완성하는
                <br />
                B2B ERP, Linker X입니다.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex items-center gap-1.5 bg-[#1668E8] hover:bg-[#1255C4] text-white font-bold text-sm px-6 py-3.5 rounded-lg shadow-[0_8px_22px_rgba(22,104,232,0.28)] transition-all hover:-translate-y-0.5"
                >
                  <span>데모 신청하기</span>
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateView?.('features')}
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-[#0F172A] font-bold text-sm px-5 py-3.5 rounded-lg border border-slate-300 shadow-xs transition-all hover:-translate-y-0.5"
                >
                  <span>제품 자세히 보기</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            {/* Right Floating Workflow ERP Mockup */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <div className="w-full max-w-[590px] rounded-2xl bg-white shadow-[0_24px_60px_-14px_rgba(15,23,42,0.2)] border border-slate-200/80 overflow-hidden flex">
                {/* Dark Sidebar */}
                <div className="w-32 sm:w-36 bg-[#111C33] text-slate-300 p-3.5 shrink-0 flex flex-col justify-between">
                  <div>
                    <div className="mb-5">
                      <LinkerXLogo variant="dark" size="sm" />
                    </div>
                    <div className="space-y-1">
                      {[
                        { label: '홈', icon: Home, active: false },
                        { label: '주문관리', icon: ShoppingBag, active: true },
                        { label: '물류/배송', icon: Truck, active: false },
                        { label: '재고관리', icon: Boxes, active: false },
                        { label: '매출/수금', icon: Receipt, active: false },
                        { label: '회계전표', icon: FileText, active: false },
                        { label: '대시보드', icon: LayoutDashboard, active: false }
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-semibold ${
                              item.active ? 'bg-[#1668E8] text-white' : 'text-slate-400'
                            }`}
                          >
                            <Icon size={12} className="shrink-0" />
                            <span>{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Main White Workspace */}
                <div className="flex-1 bg-[#F8FAFC] p-4 sm:p-5 min-w-0">
                  {/* Search Header */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex-1 relative">
                      <Search
                        size={12}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="text"
                        readOnly
                        value="주문번호, 거래처명 검색"
                        className="w-full bg-white border border-slate-200 rounded-lg pl-7 pr-2 py-1.5 text-[10.5px] text-slate-400 outline-none"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                        <Bell size={11} />
                      </div>
                      <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-200 text-[#1668E8] flex items-center justify-center">
                        <User size={11} />
                      </div>
                    </div>
                  </div>

                  {/* Flow Strip */}
                  <div className="bg-white rounded-xl p-3 border border-slate-200/80 mb-3.5">
                    <div className="text-[11px] font-extrabold text-[#0F172A] mb-2">업무 흐름</div>
                    <div className="flex items-center justify-between gap-1 text-[11px] font-bold">
                      {['주문', '상차', '배송', '전표'].map((step, idx) => (
                        <React.Fragment key={step}>
                          <span
                            className={`flex-1 text-center py-1.5 rounded-lg border ${
                              idx === 0
                                ? 'bg-[#1668E8] text-white border-[#1668E8]'
                                : idx === 3
                                ? 'bg-[#E0F7F4] text-[#0D9488] border-teal-200'
                                : 'bg-[#EFF6FF] text-[#1668E8] border-blue-100'
                            }`}
                          >
                            {step}
                          </span>
                          {idx < 3 && (
                            <ChevronRight size={13} className="text-slate-400 shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Mini Table */}
                  <div className="bg-white rounded-xl p-3 border border-slate-200/80 overflow-x-auto">
                    <div className="text-[11px] font-extrabold text-[#0F172A] mb-2">주문 현황</div>
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 text-[9.5px] text-slate-400">
                          <th className="pb-1.5 pr-2">주문번호</th>
                          <th className="pb-1.5 pr-2">거래처</th>
                          <th className="pb-1.5 pr-2">주문일</th>
                          <th className="pb-1.5 text-right">상태</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-[10px]">
                        <tr>
                          <td className="py-2 pr-2 font-mono text-slate-500">SO-250124-001</td>
                          <td className="py-2 pr-2 font-bold text-[#0F172A]">한빛유통</td>
                          <td className="py-2 pr-2 text-slate-500">2025-01-24</td>
                          <td className="py-2 text-right">
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-50 text-[#1668E8]">
                              배송중
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2 pr-2 font-mono text-slate-500">SO-250124-002</td>
                          <td className="py-2 pr-2 font-bold text-[#0F172A]">대성식품</td>
                          <td className="py-2 pr-2 text-slate-500">2025-01-24</td>
                          <td className="py-2 text-right">
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-emerald-50 text-emerald-600">
                              상차완료
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2 pr-2 font-mono text-slate-500">SO-250124-003</td>
                          <td className="py-2 pr-2 font-bold text-[#0F172A]">나무마트</td>
                          <td className="py-2 pr-2 text-slate-500">2025-01-24</td>
                          <td className="py-2 text-right">
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-50 text-amber-600">
                              준비중
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Connected 4-Stage Pipeline Bar */}
      <section className="bg-white py-6 sm:py-7 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <span className="inline-block text-xs font-extrabold text-[#1668E8] tracking-wide mb-2">
              업무 흐름
            </span>
            <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight mb-2.5">
              주문에서 전표까지, 하나로 연결된 업무 흐름
            </h2>
            <p className="text-sm text-[#475569] font-medium">
              영업, 물류, 재고, 회계를 유기적으로 연결해 데이터가 끊기지 않고, 업무가 더 빠르고 정확해집니다.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FLOW_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div key={stage.id} className="relative flex items-center">
                  <button
                    type="button"
                    onClick={() => scrollToStage(stage.id)}
                    className="w-full bg-[#F4F7FB] hover:bg-[#EEF5FF] border border-slate-200/80 hover:border-blue-300 rounded-2xl p-5 flex items-center gap-4 text-left transition-all shadow-xs"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stage.tone}`}
                    >
                      <Icon size={22} />
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-[#0F172A]">{stage.label}</div>
                      <div className="text-xs text-[#64748B] font-medium mt-0.5">{stage.desc}</div>
                    </div>
                  </button>

                  {idx < FLOW_STAGES.length - 1 && (
                    <ChevronRight
                      size={18}
                      className="hidden lg:block absolute -right-3.5 text-[#0EA5E9] z-10"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. 4 Stacked Stage Detail Cards ("업무 흐름, 이렇게 이어집니다") */}
      <section className="bg-[#F4F7FB] py-6 sm:py-7 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight mb-2.5">
              업무 흐름, 이렇게 이어집니다
            </h2>
            <p className="text-sm text-[#475569] font-medium">
              각 업무가 유기적으로 연결되어, 반복 업무는 줄이고 정확한 운영이 가능합니다.
            </p>
          </div>

          <div className="space-y-3.5">
            {/* 01 주문 관리 */}
            <div
              id="workflow-step-01"
              className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-4 flex items-start gap-3.5">
                <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1668E8] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  01
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0F172A] mb-1.5">주문 관리</h3>
                  <p className="text-xs sm:text-[13.5px] text-[#64748B] font-medium leading-relaxed">
                    거래처 주문을 빠르고 정확하게 접수하고, 출고와 재고로 자동 연계합니다.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 bg-[#F8FAFC] rounded-xl border border-slate-200/80 p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold text-[#0F172A]">주문관리</span>
                  <button
                    type="button"
                    onClick={handleAddSampleOrder}
                    className="inline-flex items-center gap-1 bg-[#1668E8] hover:bg-[#1255C4] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <Plus size={12} />
                    <span>주문 등록</span>
                  </button>
                </div>
                {orderToast && (
                  <div className="mb-2.5 px-3 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-[#1668E8] text-[11px] font-bold">
                    {orderToast}
                  </div>
                )}
                <div className="overflow-x-auto bg-white rounded-lg border border-slate-200/70">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[10.5px] text-slate-400">
                        <th className="py-2 px-3">주문번호</th>
                        <th className="py-2 px-3">거래처</th>
                        <th className="py-2 px-3">납기일</th>
                        <th className="py-2 px-3">수량</th>
                        <th className="py-2 px-3 text-right">상태</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {orders.map((ord) => (
                        <tr key={ord.no}>
                          <td className="py-2 px-3 font-mono text-[11px] text-slate-500">{ord.no}</td>
                          <td className="py-2 px-3 font-bold text-[#0F172A]">{ord.client}</td>
                          <td className="py-2 px-3 text-slate-600">{ord.due}</td>
                          <td className="py-2 px-3 font-semibold text-slate-700">{ord.qty}</td>
                          <td className="py-2 px-3 text-right">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${pillClass(ord.status)}`}>
                              {ord.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 02 상차 관리 */}
            <div
              id="workflow-step-02"
              className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-4 flex items-start gap-3.5">
                <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1668E8] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  02
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0F172A] mb-1.5">상차 관리</h3>
                  <p className="text-xs sm:text-[13.5px] text-[#64748B] font-medium leading-relaxed">
                    출고할 주문을 묶어 상차를 진행하고, 차량·기사·적재 정보를 체계적으로 관리합니다.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 bg-[#F8FAFC] rounded-xl border border-slate-200/80 p-4">
                <div className="text-xs font-extrabold text-[#0F172A] mb-3">상차관리</div>
                <div className="overflow-x-auto bg-white rounded-lg border border-slate-200/70">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[10.5px] text-slate-400">
                        <th className="py-2 px-3">상차번호</th>
                        <th className="py-2 px-3">차량</th>
                        <th className="py-2 px-3">기사</th>
                        <th className="py-2 px-3">적재 주문</th>
                        <th className="py-2 px-3 text-right">상태</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500">LD-250124-01</td>
                        <td className="py-2.5 px-3 font-bold text-[#0F172A]">12가 3456</td>
                        <td className="py-2.5 px-3 text-slate-700 font-medium">김민수</td>
                        <td className="py-2.5 px-3 font-semibold text-slate-700">3건</td>
                        <td className="py-2.5 px-3 text-right">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${pillClass('상차완료')}`}>
                            상차완료
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 03 배송 관리 */}
            <div
              id="workflow-step-03"
              className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-4 flex items-start gap-3.5">
                <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1668E8] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  03
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0F172A] mb-1.5">배송 관리</h3>
                  <p className="text-xs sm:text-[13.5px] text-[#64748B] font-medium leading-relaxed">
                    배송 진행 상황을 실시간으로 확인하고, 도착 완료 시 주문과 자동으로 연동됩니다.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 bg-[#F8FAFC] rounded-xl border border-slate-200/80 p-4">
                <div className="text-xs font-extrabold text-[#0F172A] mb-3">배송관리</div>
                <div className="overflow-x-auto bg-white rounded-lg border border-slate-200/70">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[10.5px] text-slate-400">
                        <th className="py-2 px-3">배송번호</th>
                        <th className="py-2 px-3">배송지역</th>
                        <th className="py-2 px-3">도착예정</th>
                        <th className="py-2 px-3 text-right">상태</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="py-2 px-3 font-mono text-[11px] text-slate-500">DL-250124-01</td>
                        <td className="py-2 px-3 font-bold text-[#0F172A]">서울·경기</td>
                        <td className="py-2 px-3 text-slate-600">2025-01-24</td>
                        <td className="py-2 px-3 text-right">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${pillClass('배송중')}`}>
                            배송중
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-mono text-[11px] text-slate-500">DL-250124-02</td>
                        <td className="py-2 px-3 font-bold text-[#0F172A]">대전·충청</td>
                        <td className="py-2 px-3 text-slate-600">2025-01-24</td>
                        <td className="py-2 px-3 text-right">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${pillClass('도착완료')}`}>
                            도착완료
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 04 전표 처리 */}
            <div
              id="workflow-step-04"
              className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-4 flex items-start gap-3.5">
                <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1668E8] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  04
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0F172A] mb-1.5">전표 처리</h3>
                  <p className="text-xs sm:text-[13.5px] text-[#64748B] font-medium leading-relaxed">
                    배송 완료된 주문을 기준으로 매출 전표를 자동 생성해 회계까지 한 번에 연결합니다.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 bg-[#F8FAFC] rounded-xl border border-slate-200/80 p-4">
                <div className="text-xs font-extrabold text-[#0F172A] mb-3">전표관리</div>
                <div className="overflow-x-auto bg-white rounded-lg border border-slate-200/70">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-[10.5px] text-slate-400">
                        <th className="py-2 px-3">전표번호</th>
                        <th className="py-2 px-3">거래처</th>
                        <th className="py-2 px-3">전표일</th>
                        <th className="py-2 px-3">금액</th>
                        <th className="py-2 px-3 text-right">상태</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="py-2 px-3 font-mono text-[11px] text-slate-500">SI-250124-001</td>
                        <td className="py-2 px-3 font-bold text-[#0F172A]">한빛유통</td>
                        <td className="py-2 px-3 text-slate-600">2025-01-24</td>
                        <td className="py-2 px-3 font-bold text-[#0F172A]">3,200,000</td>
                        <td className="py-2 px-3 text-right">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${pillClass('전표생성')}`}>
                            전표생성
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 font-mono text-[11px] text-slate-500">SI-250124-002</td>
                        <td className="py-2 px-3 font-bold text-[#0F172A]">대성식품</td>
                        <td className="py-2 px-3 text-slate-600">2025-01-24</td>
                        <td className="py-2 px-3 font-bold text-[#0F172A]">1,800,000</td>
                        <td className="py-2 px-3 text-right">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${pillClass('전표생성')}`}>
                            전표생성
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* 4. 2-Column Inventory & Receivables Management */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            {/* Left: 재고 관리 */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6">
                <div className="flex items-center gap-2 mb-2">
                  <Boxes size={18} className="text-[#1668E8]" />
                  <h3 className="text-lg font-extrabold text-[#0F172A]">재고 관리</h3>
                </div>
                <p className="text-xs text-[#64748B] font-medium leading-relaxed mb-4">
                  입고, 출고, 재고 현황을 실시간으로 관리해 정확한 재고 운영을 지원합니다.
                </p>
                <ul className="space-y-2 text-xs font-bold text-[#334155]">
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#0D9488]" />
                    <span>실시간 재고 현황 조회</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#0D9488]" />
                    <span>입·출고 자동 연계</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#0D9488]" />
                    <span>재고 부족/과다 알림</span>
                  </li>
                </ul>
              </div>

              <div className="sm:col-span-6 bg-[#F8FAFC] rounded-xl border border-slate-200/80 p-3">
                <div className="text-[11px] font-extrabold text-[#0F172A] mb-2">재고 현황</div>
                <table className="w-full text-left border-collapse text-[10.5px] bg-white rounded-lg overflow-hidden">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400">
                      <th className="py-1.5 px-2">품목</th>
                      <th className="py-1.5 px-2">현재고</th>
                      <th className="py-1.5 px-2">안전재고</th>
                      <th className="py-1.5 px-2 text-right">상태</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-2 px-2 font-bold text-[#0F172A]">A상품</td>
                      <td className="py-2 px-2">1,240</td>
                      <td className="py-2 px-2 text-slate-500">500</td>
                      <td className="py-2 px-2 text-right">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${pillClass('정상')}`}>정상</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-2 font-bold text-[#0F172A]">B상품</td>
                      <td className="py-2 px-2">320</td>
                      <td className="py-2 px-2 text-slate-500">300</td>
                      <td className="py-2 px-2 text-right">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${pillClass('주의')}`}>주의</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-2 font-bold text-[#0F172A]">C상품</td>
                      <td className="py-2 px-2">95</td>
                      <td className="py-2 px-2 text-slate-500">200</td>
                      <td className="py-2 px-2 text-right">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${pillClass('부족')}`}>부족</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: 수금(매출채권) 관리 */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6">
                <div className="flex items-center gap-2 mb-2">
                  <Receipt size={18} className="text-[#0D9488]" />
                  <h3 className="text-lg font-extrabold text-[#0F172A]">수금(매출채권) 관리</h3>
                </div>
                <p className="text-xs text-[#64748B] font-medium leading-relaxed mb-4">
                  거래처별 매출과 수금 현황을 체계적으로 관리해 빠르고 안정적인 자금 운영이 가능합니다.
                </p>
                <ul className="space-y-2 text-xs font-bold text-[#334155]">
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#0D9488]" />
                    <span>거래처별 매출·수금 현황</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#0D9488]" />
                    <span>미수금 내역 관리</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check size={14} className="text-[#0D9488]" />
                    <span>수금 예정 알림</span>
                  </li>
                </ul>
              </div>

              <div className="sm:col-span-6 bg-[#F8FAFC] rounded-xl border border-slate-200/80 p-3">
                <div className="text-[11px] font-extrabold text-[#0F172A] mb-2">수금 현황</div>
                <table className="w-full text-left border-collapse text-[10.5px] bg-white rounded-lg overflow-hidden">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400">
                      <th className="py-1.5 px-2">거래처</th>
                      <th className="py-1.5 px-2">매출액</th>
                      <th className="py-1.5 px-2">수금액</th>
                      <th className="py-1.5 px-2 text-right">미수금</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-2 px-2 font-bold text-[#0F172A]">한빛유통</td>
                      <td className="py-2 px-2">3,200,000</td>
                      <td className="py-2 px-2">3,200,000</td>
                      <td className="py-2 px-2 text-right font-semibold text-slate-500">0</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-2 font-bold text-[#0F172A]">대성식품</td>
                      <td className="py-2 px-2">1,800,000</td>
                      <td className="py-2 px-2">1,200,000</td>
                      <td className="py-2 px-2 text-right">
                        <span className="px-1.5 py-0.5 rounded bg-blue-50 text-[#1668E8] font-extrabold">
                          600,000
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 px-2 font-bold text-[#0F172A]">나무마트</td>
                      <td className="py-2 px-2">2,500,000</td>
                      <td className="py-2 px-2">2,500,000</td>
                      <td className="py-2 px-2 text-right font-semibold text-slate-500">0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Control Dashboard Showcase */}
      <section className="bg-white py-6 sm:py-7">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-extrabold text-[#1668E8] mb-2">
              컨트롤 대시보드
            </span>
            <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight leading-snug mb-3">
              전 과정이 한눈에 보이는
              <br />
              통합 운영 대시보드
            </h2>
            <p className="text-sm text-[#475569] font-medium leading-relaxed">
              주문, 출고, 배송, 매출, 수금, 재고까지
              <br />
              핵심 업무 현황을 한 화면에서 확인하고, 빠르게 대응할 수 있습니다.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)] border border-slate-200/90 overflow-hidden flex flex-col sm:flex-row">
              {/* Dark Sidebar */}
              <div className="w-full sm:w-36 bg-[#111C33] text-slate-300 p-3.5 shrink-0">
                <div className="mb-4">
                  <LinkerXLogo variant="dark" size="sm" />
                </div>
                <div className="flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible">
                  {[
                    { label: '홈', icon: Home },
                    { label: '주문관리', icon: ShoppingBag },
                    { label: '물류/배송', icon: Truck },
                    { label: '재고관리', icon: Boxes },
                    { label: '매출/수금', icon: Receipt },
                    { label: '회계전표', icon: FileText },
                    { label: '대시보드', icon: LayoutDashboard, active: true }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                          item.active ? 'bg-[#1668E8] text-white' : 'text-slate-400'
                        }`}
                      >
                        <Icon size={12} />
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Dashboard Body */}
              <div className="flex-1 bg-[#F8FAFC] p-4 sm:p-5 min-w-0">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-base font-extrabold text-[#0F172A]">운영 대시보드</h4>
                  <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-[10.5px] font-semibold text-slate-600">
                    <Calendar size={11} className="text-[#1668E8]" />
                    <span>오늘 | 2025-01-24 (금)</span>
                  </div>
                </div>

                {/* Clickable Pipeline */}
                <div className="bg-white rounded-xl border border-slate-200/80 p-3 mb-3.5">
                  <div className="grid grid-cols-4 gap-2">
                    {['주문', '상차', '배송', '전표'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setActiveDashStage(st);
                          setDashSummaryNote(
                            st === '주문'
                              ? '진행중 주문 18건 · 당일 출고 예정 12건'
                              : st === '상차'
                              ? '상차 완료 차량 4대 · 적재율 94.5%'
                              : st === '배송'
                              ? '실시간 배송중 14건 · 도착 완료 28건'
                              : '당일 전표 발행 28건 · 자동 정산 완료'
                          );
                        }}
                        className={`py-2 px-2 rounded-lg text-xs font-bold border transition-all ${
                          activeDashStage === st
                            ? 'bg-[#1668E8] text-white border-[#1668E8]'
                            : 'bg-[#F4F7FB] text-slate-700 border-slate-200 hover:border-blue-300'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 text-[11px] font-semibold text-[#1668E8] px-1">
                    {dashSummaryNote}
                  </div>
                </div>

                {/* Chart + Key Status List */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-7 bg-white rounded-xl border border-slate-200/80 p-3">
                    <div className="text-[11px] font-extrabold text-[#0F172A] mb-2">
                      월별 출고 현황
                    </div>
                    <div className="h-24 flex items-end justify-between gap-1.5 border-b border-slate-100 pb-1">
                      {dashBars.map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t bg-gradient-to-t from-[#1668E8] to-[#38BDF8]"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-5 bg-white rounded-xl border border-slate-200/80 p-3">
                    <div className="text-[11px] font-extrabold text-[#0F172A] mb-2">주요 현황</div>
                    <div className="space-y-1.5 text-[11px]">
                      {[
                        { label: '진행중 주문', val: '18건', stage: '주문' },
                        { label: '배송중 건', val: '14건', stage: '배송' },
                        { label: '미수금', val: '60만원', stage: '전표' }
                      ].map((row) => (
                        <button
                          key={row.label}
                          type="button"
                          onClick={() => setActiveDashStage(row.stage)}
                          className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg bg-[#F8FAFC] hover:bg-blue-50 text-slate-700 font-bold transition-colors"
                        >
                          <span>{row.label}</span>
                          <span className="text-[#1668E8]">{row.val} ›</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom Blue-Cyan CTA Banner (Image 4) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#1351D8] via-[#1668E8] to-[#0EA5E9] text-white">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 overflow-hidden">
          <div className="absolute -right-12 -top-16 h-64 w-64 rotate-45 bg-[#22D3EE]/20 rounded-3xl" />
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-6 sm:py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-snug">
            지금, Linker X로
            <br />
            끊김 없는 업무 흐름을 시작하세요.
          </h2>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenDemo}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-blue-50 text-[#0F172A] font-bold text-sm px-6 py-3 rounded-lg shadow-md transition-colors"
            >
              <span>데모 신청하기</span>
              <ChevronRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => onNavigateView?.('contact')}
              className="inline-flex items-center gap-1.5 bg-[#2DD4BF] hover:bg-[#14B8A6] text-[#0F172A] font-extrabold text-sm px-6 py-3 rounded-lg shadow-md transition-colors"
            >
              <span>상담 문의하기</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WorkflowPage;
