import React, { useState } from 'react';
import {
  LayoutDashboard,
  Factory,
  Boxes,
  ShoppingBag,
  ShoppingCart,
  ShieldCheck,
  Database,
  Bell,
  User,
  Calendar,
  Play,
  Check,
  Package,
  Truck,
  TrendingUp,
  ClipboardCheck,
  AlertTriangle
} from 'lucide-react';
import LinkerXLogo from './LinkerXLogo';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: '대시보드', icon: LayoutDashboard, moduleKey: null },
  { id: 'production', label: '생산', icon: Factory, moduleKey: 'production' },
  { id: 'inventory', label: '재고/물류', icon: Boxes, moduleKey: 'inventory' },
  { id: 'sales', label: '판매', icon: ShoppingBag, moduleKey: 'sales' },
  { id: 'purchase', label: '구매', icon: ShoppingCart, moduleKey: 'purchase' },
  { id: 'quality', label: '품질', icon: ShieldCheck, moduleKey: 'quality' },
  { id: 'master', label: '기준정보', icon: Database, moduleKey: null }
];

const MODULE_MOCKUPS = {
  production: {
    pageTitle: '생산 관리',
    subTabs: ['생산계획', '생산지시', '생산실적', '원자재 투입', '품질관리'],
    kpis: [
      { label: '금일 생산 계획', value: '12건', icon: Calendar, iconBg: 'bg-blue-50 text-[#1668E8]' },
      { label: '진행 중', value: '8건', icon: Play, iconBg: 'bg-cyan-50 text-[#0EA5E9]' },
      { label: '완료', value: '4건', icon: Check, iconBg: 'bg-emerald-50 text-emerald-600' }
    ],
    tableTitle: '생산지시 현황',
    columns: ['지시번호', '제품명', '계획수량', '진행상태'],
    rows: [
      { code: 'PR-250118-001', name: '샐러드 믹스', qty: '5,000개', status: '진행 중', tone: 'blue' },
      { code: 'PR-250118-002', name: '닭가슴살 샐러드', qty: '3,000개', status: '진행 중', tone: 'blue' },
      { code: 'PR-250118-003', name: '그린샐러드', qty: '2,000개', status: '완료', tone: 'green' }
    ],
    chartTitle: '생산 실적 추이',
    bars: [
      { day: '월', plan: 38, actual: 32 },
      { day: '화', plan: 54, actual: 48 },
      { day: '수', plan: 64, actual: 72 },
      { day: '목', plan: 78, actual: 84 },
      { day: '금', plan: 90, actual: 94 }
    ]
  },
  inventory: {
    pageTitle: '재고·물류 관리',
    subTabs: ['실시간 재고', '입출고 현황', 'LOT/유통기한', '창고 이동', '배송 관제'],
    kpis: [
      { label: '보관 총 품목', value: '348종', icon: Package, iconBg: 'bg-blue-50 text-[#1668E8]' },
      { label: '금일 출고 대기', value: '24건', icon: Truck, iconBg: 'bg-cyan-50 text-[#0EA5E9]' },
      { label: '유통기한 임박', value: '2건', icon: AlertTriangle, iconBg: 'bg-amber-50 text-amber-600' }
    ],
    tableTitle: '창고 LOT 입출고 현황',
    columns: ['LOT 번호', '품목명', '현재고', '상태'],
    rows: [
      { code: 'LT-250118-A1', name: '유기농 로메인', qty: '420 kg', status: '적정', tone: 'green' },
      { code: 'LT-250117-B3', name: '훈제 닭가슴살', qty: '1,250 pack', status: '출고중', tone: 'blue' },
      { code: 'LT-250115-C2', name: '발사믹 드레싱', qty: '85 box', status: '임박주의', tone: 'amber' }
    ],
    chartTitle: '일별 입출고 물동량',
    bars: [
      { day: '월', plan: 45, actual: 52 },
      { day: '화', plan: 60, actual: 58 },
      { day: '수', plan: 72, actual: 70 },
      { day: '목', plan: 65, actual: 76 },
      { day: '금', plan: 84, actual: 88 }
    ]
  },
  sales: {
    pageTitle: '판매 관리',
    subTabs: ['수주 현황', '출고/납품', '매출 정산', '거래처 단가', '미수금 관리'],
    kpis: [
      { label: '금일 수주 접수', value: '36건', icon: ShoppingBag, iconBg: 'bg-blue-50 text-[#1668E8]' },
      { label: '납품 완료', value: '29건', icon: Check, iconBg: 'bg-emerald-50 text-emerald-600' },
      { label: '금월 목표 달성', value: '108%', icon: TrendingUp, iconBg: 'bg-cyan-50 text-[#0EA5E9]' }
    ],
    tableTitle: '거래처 수주 현황',
    columns: ['수주번호', '거래처명', '납품수량', '진행상태'],
    rows: [
      { code: 'SO-250118-011', name: '프레시마켓 강남점', qty: '1,800개', status: '출고완료', tone: 'green' },
      { code: 'SO-250118-012', name: '그린푸드 유통센터', qty: '3,200개', status: '배송중', tone: 'blue' },
      { code: 'SO-250118-013', name: '데일리키친 직영점', qty: '950개', status: '피킹중', tone: 'blue' }
    ],
    chartTitle: '주간 매출 추이',
    bars: [
      { day: '월', plan: 50, actual: 55 },
      { day: '화', plan: 58, actual: 64 },
      { day: '수', plan: 68, actual: 74 },
      { day: '목', plan: 72, actual: 80 },
      { day: '금', plan: 86, actual: 95 }
    ]
  },
  purchase: {
    pageTitle: '구매 관리',
    subTabs: ['발주 계획', '자재 발주서', '입고 검수', '공급사 단가', '매입 정산'],
    kpis: [
      { label: '금일 발주 건수', value: '14건', icon: ShoppingCart, iconBg: 'bg-blue-50 text-[#1668E8]' },
      { label: '입고 예정', value: '9건', icon: Truck, iconBg: 'bg-cyan-50 text-[#0EA5E9]' },
      { label: '입고 완료', value: '5건', icon: Check, iconBg: 'bg-emerald-50 text-emerald-600' }
    ],
    tableTitle: '원자재 발주 현황',
    columns: ['발주번호', '공급처', '발주수량', '진행상태'],
    rows: [
      { code: 'PO-250118-004', name: '청정농산 영농법인', qty: '800 kg', status: '입고완료', tone: 'green' },
      { code: 'PO-250118-005', name: '코리안패키징', qty: '15,000 EA', status: '운송중', tone: 'blue' },
      { code: 'PO-250118-006', name: '한빛양념소스', qty: '300 L', status: '검수대기', tone: 'amber' }
    ],
    chartTitle: '원자재 입고 추이',
    bars: [
      { day: '월', plan: 42, actual: 40 },
      { day: '화', plan: 55, actual: 58 },
      { day: '수', plan: 60, actual: 65 },
      { day: '목', plan: 70, actual: 72 },
      { day: '금', plan: 82, actual: 86 }
    ]
  },
  quality: {
    pageTitle: '품질 관리',
    subTabs: ['입고 검사', '공정 품질', '출하 검사', 'HACCP 일지', '이력 추적'],
    kpis: [
      { label: '금일 검사 건수', value: '18건', icon: ClipboardCheck, iconBg: 'bg-blue-50 text-[#1668E8]' },
      { label: '적합 판정', value: '17건', icon: Check, iconBg: 'bg-emerald-50 text-emerald-600' },
      { label: '품질 적합률', value: '99.4%', icon: ShieldCheck, iconBg: 'bg-cyan-50 text-[#0EA5E9]' }
    ],
    tableTitle: 'HACCP 품질 검사 현황',
    columns: ['검사번호', '대상 품목', '검사구분', '판정'],
    rows: [
      { code: 'QC-250118-021', name: '샐러드 믹스', qty: '미생물/금속검출', status: '적합', tone: 'green' },
      { code: 'QC-250118-022', name: '닭가슴살 샐러드', qty: '중심온도 체크', status: '적합', tone: 'green' },
      { code: 'QC-250118-023', name: '그린샐러드', qty: '포장 밀봉검사', status: '검사중', tone: 'blue' }
    ],
    chartTitle: '주간 품질 적합률 추이',
    bars: [
      { day: '월', plan: 90, actual: 94 },
      { day: '화', plan: 92, actual: 95 },
      { day: '수', plan: 94, actual: 97 },
      { day: '목', plan: 95, actual: 98 },
      { day: '금', plan: 96, actual: 99 }
    ]
  }
};

const statusPillStyle = (tone) => {
  if (tone === 'green') {
    return 'bg-emerald-50 text-emerald-600 border border-emerald-200/80';
  }
  if (tone === 'amber') {
    return 'bg-amber-50 text-amber-600 border border-amber-200/80';
  }
  return 'bg-blue-50 text-[#1668E8] border border-blue-200/80';
};

export const HeroErpDashboard = () => {
  const barPairs = [
    { label: 'M', a: 28, b: 36 },
    { label: 'T', a: 42, b: 54 },
    { label: 'W', a: 52, b: 68 },
    { label: 'T', a: 46, b: 62 },
    { label: 'F', a: 60, b: 82 },
    { label: 'S', a: 68, b: 92 }
  ];

  // Donut progress 78%
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference * (1 - 0.78);

  return (
    <div className="w-full max-w-[540px] rounded-2xl bg-white shadow-[0_24px_60px_-12px_rgba(15,23,42,0.22)] border border-slate-200/80 overflow-hidden flex text-left select-none">
      {/* Dark Navy Sidebar */}
      <div className="w-[116px] sm:w-[132px] bg-[#111C33] text-slate-300 flex flex-col justify-between p-3.5 shrink-0">
        <div>
          <div className="mb-5 pt-1">
            <LinkerXLogo variant="dark" size="sm" />
          </div>
          <div className="space-y-1">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === 'dashboard';
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#1668E8] text-white shadow-sm'
                      : 'text-slate-400'
                  }`}
                >
                  <Icon size={13} className="shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="text-[10px] text-slate-500 font-medium px-2 pt-3 border-t border-slate-800/80">
          LIVE SYNC
        </div>
      </div>

      {/* Main White/Slate Content */}
      <div className="flex-1 bg-[#F8FAFC] p-4 sm:p-5 flex flex-col gap-3.5 min-w-0">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
          <span className="text-sm sm:text-base font-extrabold text-[#0F172A] tracking-tight">
            ERP 대시보드
          </span>
          <div className="flex items-center gap-2 text-slate-400">
            <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center">
              <Bell size={12} />
            </div>
            <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-200 text-[#1668E8] flex items-center justify-center">
              <User size={12} />
            </div>
          </div>
        </div>

        {/* 3 Status Cards */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white rounded-xl p-2.5 border border-slate-200/70 shadow-xs">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-5 h-5 rounded-md bg-blue-50 text-[#1668E8] flex items-center justify-center">
                <Factory size={11} />
              </span>
              <span className="text-[10px] font-semibold text-slate-500 truncate">생산 현황</span>
            </div>
            <div className="text-xs font-extrabold text-[#1668E8] pl-0.5">진행 중</div>
          </div>

          <div className="bg-white rounded-xl p-2.5 border border-slate-200/70 shadow-xs">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-5 h-5 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Boxes size={11} />
              </span>
              <span className="text-[10px] font-semibold text-slate-500 truncate">재고 현황</span>
            </div>
            <div className="text-xs font-extrabold text-emerald-600 pl-0.5">안정</div>
          </div>

          <div className="bg-white rounded-xl p-2.5 border border-slate-200/70 shadow-xs">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="w-5 h-5 rounded-md bg-amber-50 text-amber-600 flex items-center justify-center">
                <ShoppingBag size={11} />
              </span>
              <span className="text-[10px] font-semibold text-slate-500 truncate">주문 현황</span>
            </div>
            <div className="text-xs font-extrabold text-[#0F172A] pl-0.5">출고준비</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-12 gap-2.5">
          {/* Bar Chart */}
          <div className="col-span-7 bg-white rounded-xl p-3 border border-slate-200/70 shadow-xs flex flex-col justify-between">
            <div className="text-[11px] font-bold text-[#0F172A] mb-2">생산 계획 대비 실적</div>
            <div className="h-24 flex items-end justify-between gap-1.5 pt-2 border-b border-slate-100 pb-1">
              {barPairs.map((pair, idx) => (
                <div key={idx} className="flex-1 flex items-end justify-center gap-0.5 h-full">
                  <div
                    className="w-2 rounded-t bg-[#7DD3FC]"
                    style={{ height: `${pair.a}%` }}
                  />
                  <div
                    className="w-2 rounded-t bg-[#1668E8]"
                    style={{ height: `${pair.b}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[9px] text-slate-400 font-medium pt-1 px-1">
              {barPairs.map((p, i) => (
                <span key={i}>{p.label}</span>
              ))}
            </div>
          </div>

          {/* Donut Ring */}
          <div className="col-span-5 bg-white rounded-xl p-3 border border-slate-200/70 shadow-xs flex flex-col items-center justify-between">
            <div className="text-[11px] font-bold text-[#0F172A] self-start">전체 진행률</div>
            <div className="relative w-20 h-20 flex items-center justify-center my-1">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 84 84">
                <defs>
                  <linearGradient id="lx-donut-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#14B8A6" />
                    <stop offset="100%" stopColor="#1668E8" />
                  </linearGradient>
                </defs>
                <circle
                  cx="42"
                  cy="42"
                  r={radius}
                  stroke="#E2E8F0"
                  strokeWidth="9"
                  fill="none"
                />
                <circle
                  cx="42"
                  cy="42"
                  r={radius}
                  stroke="url(#lx-donut-grad)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={progressOffset}
                />
              </svg>
              <span className="absolute text-base font-extrabold text-[#0F172A]">78%</span>
            </div>
            <div className="text-[9px] font-semibold text-slate-400">금일 공정 달성률</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const InteractiveErpShowcase = ({ activeTab = 'production', onSelectTab }) => {
  const [subTabIndex, setSubTabIndex] = useState(0);
  const current = MODULE_MOCKUPS[activeTab] || MODULE_MOCKUPS.production;

  const handleSidebarClick = (item) => {
    if (item.moduleKey && onSelectTab) {
      onSelectTab(item.moduleKey);
      setSubTabIndex(0);
    }
  };

  return (
    <div className="w-full rounded-2xl bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)] border border-slate-200/90 overflow-hidden flex flex-col sm:flex-row text-left">
      {/* Left Dark Navy ERP Sidebar */}
      <div className="w-full sm:w-36 bg-[#111C33] text-slate-300 p-3.5 flex sm:flex-col justify-between shrink-0">
        <div className="w-full">
          <div className="mb-4 sm:mb-5 flex items-center justify-between sm:block">
            <LinkerXLogo variant="dark" size="sm" />
          </div>
          <div className="flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.moduleKey === activeTab;
              const isClickable = Boolean(item.moduleKey);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSidebarClick(item)}
                  className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11.5px] font-semibold transition-all whitespace-nowrap text-left ${
                    isActive
                      ? 'bg-[#1668E8] text-white shadow-sm'
                      : isClickable
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-500 cursor-default'
                  }`}
                >
                  <Icon size={13} className="shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="hidden sm:block text-[9.5px] text-slate-500 font-medium pt-3 border-t border-slate-800">
          Linker X Cloud ERP
        </div>
      </div>

      {/* Main White ERP Workspace */}
      <div className="flex-1 bg-[#F8FAFC] p-4 sm:p-5 min-w-0">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-extrabold text-[#0F172A] tracking-tight">
            {current.pageTitle}
          </h4>
          <div className="flex items-center gap-2 text-slate-400">
            <div className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center">
              <Bell size={13} />
            </div>
            <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-200 text-[#1668E8] flex items-center justify-center">
              <User size={13} />
            </div>
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="flex items-center gap-4 border-b border-slate-200 mb-5 overflow-x-auto">
          {current.subTabs.map((tabLabel, idx) => {
            const active = idx === subTabIndex;
            return (
              <button
                key={tabLabel}
                type="button"
                onClick={() => setSubTabIndex(idx)}
                className={`pb-2.5 text-xs font-bold whitespace-nowrap border-b-2 transition-colors ${
                  active
                    ? 'border-[#1668E8] text-[#1668E8]'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {tabLabel}
              </button>
            );
          })}
        </div>

        {/* 3 KPI Summary Cards */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {current.kpis.map((kpi, idx) => {
            const KpiIcon = kpi.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl p-3 sm:p-3.5 border border-slate-200/80 shadow-xs flex items-center gap-3"
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${kpi.iconBg}`}>
                  <KpiIcon size={16} />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-slate-500 truncate">{kpi.label}</div>
                  <div className="text-base sm:text-lg font-extrabold text-[#0F172A] leading-tight">
                    {kpi.value}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Table + Chart Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          {/* Status Table */}
          <div className="lg:col-span-8 bg-white rounded-xl p-3.5 border border-slate-200/80 shadow-xs overflow-x-auto">
            <div className="text-xs font-extrabold text-[#0F172A] mb-2.5">{current.tableTitle}</div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[10px] font-bold text-slate-400">
                  {current.columns.map((col) => (
                    <th key={col} className="pb-2 pr-1.5 last:pr-0 font-semibold whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[10.5px]">
                {current.rows.map((row) => (
                  <tr key={row.code} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-2 pr-1.5 font-mono text-[9.5px] text-slate-500 whitespace-nowrap">
                      {row.code}
                    </td>
                    <td className="py-2 pr-1.5 font-bold text-[#0F172A] whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="py-2 pr-1.5 font-semibold text-slate-600 whitespace-nowrap">
                      {row.qty}
                    </td>
                    <td className="py-2 text-right whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[9.5px] font-bold ${statusPillStyle(
                          row.tone
                        )}`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Trend Chart */}
          <div className="lg:col-span-4 bg-white rounded-xl p-3.5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div className="text-xs font-extrabold text-[#0F172A] mb-2.5">{current.chartTitle}</div>
            <div className="h-28 flex items-end justify-between gap-1.5 border-b border-slate-100 pb-1.5 pt-2">
              {current.bars.map((bar) => (
                <div key={bar.day} className="flex-1 flex items-end justify-center gap-0.5 h-full">
                  <div
                    className="w-2 rounded-t bg-[#7DD3FC] transition-all duration-300"
                    style={{ height: `${bar.plan}%` }}
                  />
                  <div
                    className="w-2 rounded-t bg-[#1668E8] transition-all duration-300"
                    style={{ height: `${bar.actual}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] font-semibold text-slate-400 pt-1.5 px-1">
              {current.bars.map((bar) => (
                <span key={bar.day}>{bar.day}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
