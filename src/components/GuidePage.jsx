import React, { useState, useMemo } from 'react';
import {
  MessageSquare,
  MonitorPlay,
  Handshake,
  Flag,
  Layers,
  Target,
  TrendingUp,
  Check,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Home,
  Briefcase,
  ShoppingCart,
  Boxes,
  Factory,
  Receipt,
  Users,
  Database,
  Search,
  Bell,
  User,
  Plus
} from 'lucide-react';
import LinkerXLogo from './LinkerXLogo';

const PROCESS_STEPS = [
  {
    num: '1',
    title: '상담',
    desc: '업무 현황과 고민을 듣고 필요한 방향을 함께 정리합니다.',
    icon: MessageSquare,
    badgeBg: 'bg-blue-50 border-blue-200 text-[#1668E8]',
    numBg: 'bg-[#1668E8]'
  },
  {
    num: '2',
    title: '시연',
    desc: 'Linker X를 직접 확인하며 우리 업무에 맞는 활용 방안을 살펴봅니다.',
    icon: MonitorPlay,
    badgeBg: 'bg-sky-50 border-sky-200 text-[#0284C7]',
    numBg: 'bg-[#0EA5E9]'
  },
  {
    num: '3',
    title: '도입 협의',
    desc: '범위, 일정, 운영 방식 등을 구체적으로 협의하고 도입을 준비합니다.',
    icon: Handshake,
    badgeBg: 'bg-cyan-50 border-cyan-200 text-[#0891B2]',
    numBg: 'bg-[#06B6D4]'
  },
  {
    num: '4',
    title: '시작',
    desc: '초기 설정과 사용자 안내를 거쳐 Linker X로 업무를 시작합니다.',
    icon: Flag,
    badgeBg: 'bg-emerald-50 border-emerald-200 text-[#0D9488]',
    numBg: 'bg-[#10B981]'
  }
];

const INITIAL_SALES_ROWS = [
  { id: 'SO-25010032', client: '비즈테크', orderDate: '2025-01-20', dueDate: '2025-01-31', status: '진행중', checked: false },
  { id: 'SO-25010031', client: '한솔엔지니어링', orderDate: '2025-01-20', dueDate: '2025-01-29', status: '진행중', checked: false },
  { id: 'SO-25010030', client: '제이엠산업', orderDate: '2025-01-17', dueDate: '2025-01-27', status: '완료', checked: false }
];

const GUIDE_FAQS = [
  {
    id: 1,
    q: '도입에는 보통 얼마나 시간이 걸리나요?',
    a: '기업 규모와 커스터마이징 범위에 따라 다르지만, 표준 도입 기준 평균 1~2주 내에 기초 데이터 이관 및 실무자 교육까지 완료하여 즉시 가동할 수 있습니다.'
  },
  {
    id: 2,
    q: '우리 회사에 맞게 기능을 설정할 수 있나요?',
    a: '네. 기업별 고유한 거래처 단가 규칙, 상차·배송 양식, 전표 출력 포맷 등 필요한 기능을 유연하게 맞춤 설정해 드립니다.'
  },
  {
    id: 3,
    q: '도입 후에도 사용 방법을 지원받을 수 있나요?',
    a: '도입 이후에도 전담 매니저의 1:1 원격 기술 지원, 사용자 매뉴얼, 신규 직원 교육 등을 상시 지원합니다.'
  },
  {
    id: 4,
    q: '기존 데이터도 연계하거나 가져올 수 있나요?',
    a: '기존에 사용하시던 엑셀 파일이나 타사 ERP의 거래처·품목·재고·단가 데이터를 전달해 주시면 검증 후 안전하게 일괄 이관해 드립니다.'
  }
];

const GuidePage = ({ notices = [], onOpenDemo, onNavigateView, onOpenInstall }) => {
  // Sales Management Demo Interactive State
  const [salesSubTab, setSalesSubTab] = useState('수주관리');
  const [salesStatusFilter, setSalesStatusFilter] = useState('전체');
  const [salesSearch, setSalesSearch] = useState('');
  const [salesRows, setSalesRows] = useState(INITIAL_SALES_ROWS);

  // Onboarding Checklist State (first 3 checked initially matching Image 1)
  const [checklist, setChecklist] = useState([
    { id: 1, label: '도입 범위와 우선순위(업무 영역) 정리', checked: true },
    { id: 2, label: '관련 데이터(거래처, 품목, 재고 등) 현황 확인', checked: true },
    { id: 3, label: '도입 일정 및 주요 담당자 지정', checked: true },
    { id: 4, label: '사내 운영 정책 및 업무 프로세스 확인', checked: false }
  ]);

  // FAQ Accordion State
  const [openFaqId, setOpenFaqId] = useState(null);

  const filteredSalesRows = useMemo(() => {
    return salesRows.filter((row) => {
      const matchStatus = salesStatusFilter === '전체' || row.status === salesStatusFilter;
      const q = salesSearch.trim().toLowerCase();
      const matchQuery =
        !q || row.id.toLowerCase().includes(q) || row.client.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [salesRows, salesStatusFilter, salesSearch]);

  const handleToggleRowCheck = (id) => {
    setSalesRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, checked: !r.checked } : r))
    );
  };

  const handleAddSampleSalesRow = () => {
    const nextNum = 33 + salesRows.length;
    const newRow = {
      id: `SO-250100${nextNum}`,
      client: nextNum % 2 === 0 ? '그린푸드' : '코리아물류',
      orderDate: '2025-01-21',
      dueDate: '2025-02-02',
      status: '진행중',
      checked: false
    };
    setSalesRows((prev) => [newRow, ...prev.slice(0, 4)]);
  };

  const toggleChecklist = (id) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const scrollToProcess = () => {
    const el = document.getElementById('onboarding-steps');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const completedCount = checklist.filter((c) => c.checked).length;

  return (
    <div className="bg-white">
      {/* 1. Hero Section (Image 1) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F4F8FF] via-[#FFFFFF] to-[#E9F4FF] border-b border-slate-200/70">
        <div className="pointer-events-none absolute -right-24 top-0 w-[560px] h-[420px] rounded-full bg-gradient-to-tr from-[#38BDF8]/18 via-[#22D3EE]/12 to-transparent blur-3xl" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#1668E8] text-xs font-bold mb-4">
                도입 안내
              </span>
              <h1 className="text-4xl sm:text-[46px] font-extrabold text-[#0F172A] tracking-tight leading-[1.2] mb-5">
                링커엑스와 시작하는
                <br />
                업무 혁신
              </h1>
              <p className="text-sm sm:text-base text-[#475569] font-medium leading-relaxed mb-8 max-w-md">
                우리 회사에 꼭 맞는 ERP, Linker X.
                <br />
                상담부터 시작까지, 도입 과정을 한눈에 확인하고
                <br />
                지금 우리 조직의 변화를 준비하세요.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigateView?.('contact')}
                  className="inline-flex items-center gap-2 bg-[#1668E8] hover:bg-[#1255C4] text-white font-bold text-sm px-6 py-3.5 rounded-lg shadow-[0_8px_22px_rgba(22,104,232,0.28)] transition-all hover:-translate-y-0.5"
                >
                  <span>도입 상담 신청</span>
                  <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  onClick={scrollToProcess}
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-[#0F172A] font-bold text-sm px-5 py-3.5 rounded-lg border border-slate-300 shadow-xs transition-all"
                >
                  <span>도입 과정 살펴보기</span>
                  <ChevronDown size={15} />
                </button>
              </div>
            </div>

            {/* Right Floating Welcome ERP Dashboard */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <div className="w-full max-w-[600px] rounded-2xl bg-white shadow-[0_24px_60px_-14px_rgba(15,23,42,0.2)] border border-slate-200/80 overflow-hidden flex">
                {/* Dark Sidebar */}
                <div className="w-28 sm:w-32 bg-[#111C33] text-slate-300 p-3 shrink-0">
                  <div className="mb-4">
                    <LinkerXLogo variant="dark" size="sm" />
                  </div>
                  <div className="space-y-1">
                    {[
                      { label: '홈', icon: Home, active: true },
                      { label: '영업', icon: Briefcase },
                      { label: '구매', icon: ShoppingCart },
                      { label: '재고', icon: Boxes },
                      { label: '생산', icon: Factory },
                      { label: '회계', icon: Receipt },
                      { label: '인사', icon: Users },
                      { label: '기준정보', icon: Database }
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold ${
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

                {/* Main White Workspace */}
                <div className="flex-1 bg-[#F8FAFC] p-4 sm:p-5 min-w-0">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">안녕하세요.</div>
                      <div className="text-sm font-extrabold text-[#0F172A]">Linker X ERP입니다.</div>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                        <Search size={11} />
                      </div>
                      <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                        <Bell size={11} />
                      </div>
                      <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-200 text-[#1668E8] flex items-center justify-center">
                        <User size={11} />
                      </div>
                    </div>
                  </div>

                  {/* 5 Module Quick Tiles */}
                  <div className="grid grid-cols-5 gap-2 mb-4">
                    {[
                      { label: '영업관리', icon: Briefcase },
                      { label: '구매관리', icon: ShoppingCart },
                      { label: '재고관리', icon: Boxes },
                      { label: '회계관리', icon: Receipt },
                      { label: '인사관리', icon: Users }
                    ].map((mod) => {
                      const Icon = mod.icon;
                      return (
                        <div
                          key={mod.label}
                          className="bg-white rounded-xl border border-slate-200/80 p-2.5 flex flex-col items-center justify-center text-center gap-1.5 shadow-xs"
                        >
                          <div className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#1668E8] flex items-center justify-center">
                            <Icon size={14} />
                          </div>
                          <span className="text-[10px] font-bold text-[#0F172A] truncate w-full">
                            {mod.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom 2 Panels */}
                  <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-5 bg-white rounded-xl border border-slate-200/80 p-3">
                      <div className="text-[11px] font-extrabold text-[#0F172A] mb-2">주요 업무</div>
                      <div className="space-y-1.5 text-[10px] font-semibold text-slate-600">
                        {['수주 등록', '구매 발주', '재고 현황', '전표 입력'].map((task) => (
                          <div
                            key={task}
                            className="flex items-center justify-between px-2 py-1.5 rounded bg-[#F8FAFC]"
                          >
                            <span>{task}</span>
                            <ChevronRight size={11} className="text-slate-400" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-7 bg-white rounded-xl border border-slate-200/80 p-3 flex flex-col justify-between">
                      <div className="text-[11px] font-extrabold text-[#0F172A] mb-2">업무 현황</div>
                      <div className="h-24 flex items-end justify-between gap-2 border-b border-slate-100 pb-1 pt-2">
                        {[34, 48, 42, 62, 74, 86].map((h, idx) => (
                          <div
                            key={idx}
                            className="flex-1 rounded-t bg-gradient-to-t from-[#1668E8] to-[#38BDF8]"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Step Onboarding Progress Track */}
      <section id="onboarding-steps" className="bg-white py-6 sm:py-7 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <span className="inline-block text-xs font-extrabold text-[#1668E8] mb-2">
              도입 프로세스
            </span>
            <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight mb-2">
              도입은 이렇게 진행됩니다
            </h2>
            <p className="text-sm text-[#475569] font-medium">
              상담부터 시작까지, 체계적인 단계로 함께합니다.
            </p>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Connecting gradient line on desktop */}
            <div className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#1668E8] via-[#0EA5E9] to-[#10B981] opacity-40 pointer-events-none" />

            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="relative flex flex-col items-center text-center">
                  <div
                    className={`relative z-10 w-22 h-22 rounded-full border-2 flex items-center justify-center mb-4 shadow-sm ${step.badgeBg}`}
                  >
                    <Icon size={28} strokeWidth={1.8} />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`w-5 h-5 rounded-full text-white text-[11px] font-extrabold inline-flex items-center justify-center ${step.numBg}`}
                    >
                      {step.num}
                    </span>
                    <span className="text-base font-extrabold text-[#0F172A]">{step.title}</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#64748B] font-medium leading-relaxed max-w-[230px]">
                    {step.desc}
                  </p>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <ChevronRight
                      size={18}
                      className="hidden lg:block absolute -right-5 top-9 text-slate-300"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Pre-Implementation Assessment ("도입 전 점검") */}
      <section className="bg-[#F4F7FB] py-6 sm:py-7 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <span className="inline-block text-xs font-extrabold text-[#1668E8] mb-2">
              도입 전 점검
            </span>
            <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#0F172A] tracking-tight leading-snug mb-3">
              우리 회사에 필요한 ERP,
              <br />
              무엇부터 확인할까요?
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] font-medium leading-relaxed">
              업무 현황을 함께 살펴보고, Linker X가 어떤 가치를 만들 수 있는지 확인해보세요.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: Layers,
                title: '업무 영역 정리',
                desc: '영업, 구매, 재고, 회계 등 관리하고 싶은 업무를 정리해요.',
                tone: 'bg-blue-100/70 text-[#1668E8]'
              },
              {
                icon: Target,
                title: '개선 과제 확인',
                desc: '지금의 불편함과 해결하고 싶은 과제를 명확히 해요.',
                tone: 'bg-sky-100/70 text-[#0284C7]'
              },
              {
                icon: TrendingUp,
                title: '기대하는 변화',
                desc: '업무 효율화, 정보 연계, 가시성 확보 등 기대 효과를 정리해요.',
                tone: 'bg-emerald-100/70 text-[#0D9488]'
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 text-center flex flex-col items-center shadow-xs"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3.5 ${item.tone}`}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#0F172A] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#64748B] font-medium leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Product Demo Interactive Preview ("제품 시연") */}
      <section className="bg-white py-6 sm:py-7 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-extrabold text-[#1668E8] mb-2">
              제품 시연
            </span>
            <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight leading-snug mb-3">
              직접 보고, 우리 업무에
              <br />
              어떻게 맞는지 확인하세요
            </h2>
            <p className="text-sm text-[#475569] font-medium leading-relaxed mb-6">
              실제 화면으로 주요 기능과 업무 흐름을 확인하며,
              <br />
              Linker X의 활용 방안을 구체적으로 살펴볼 수 있습니다.
            </p>

            <ul className="space-y-3 mb-6">
              {[
                '주요 업무별 화면과 실제 사용 흐름 확인',
                '우리 업종·조직에 맞는 활용 예시 안내',
                '도입 시 적용 가능한 구성과 운영 방식 상담'
              ].map((txt) => (
                <li key={txt} className="flex items-center gap-2.5 text-sm font-bold text-[#0F172A]">
                  <span className="w-5 h-5 rounded-full bg-[#E0F7F4] text-[#0D9488] flex items-center justify-center shrink-0">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>{txt}</span>
                </li>
              ))}
            </ul>

            {onOpenInstall && (
              <button
                type="button"
                onClick={onOpenInstall}
                className="text-xs font-bold text-[#1668E8] hover:underline"
              >
                PC·모바일 전용 실행 앱 설치 안내 보기 →
              </button>
            )}
          </div>

          {/* Right Interactive 영업관리 ERP Mockup */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)] border border-slate-200/90 overflow-hidden flex flex-col sm:flex-row">
              {/* Dark Sidebar */}
              <div className="w-full sm:w-32 bg-[#111C33] text-slate-300 p-3.5 shrink-0">
                <div className="mb-4">
                  <LinkerXLogo variant="dark" size="sm" />
                </div>
                <div className="flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible">
                  {[
                    { label: '홈', icon: Home },
                    { label: '영업', icon: Briefcase, active: true },
                    { label: '구매', icon: ShoppingCart },
                    { label: '재고', icon: Boxes },
                    { label: '생산', icon: Factory },
                    { label: '회계', icon: Receipt },
                    { label: '인사', icon: Users },
                    { label: '기준정보', icon: Database }
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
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

              {/* Workspace */}
              <div className="flex-1 bg-[#F8FAFC] p-4 sm:p-5 min-w-0">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-base sm:text-lg font-extrabold text-[#0F172A]">영업관리</h4>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                      <Search size={11} />
                    </div>
                    <div className="w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center">
                      <Bell size={11} />
                    </div>
                    <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-200 text-[#1668E8] flex items-center justify-center">
                      <User size={11} />
                    </div>
                  </div>
                </div>

                {/* Sub-tabs + Add Button */}
                <div className="flex items-center justify-between border-b border-slate-200 mb-3.5 gap-2">
                  <div className="flex items-center gap-4">
                    {['수주관리', '출고관리', '매출관리'].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSalesSubTab(tab)}
                        className={`pb-2 text-xs font-bold border-b-2 transition-colors ${
                          salesSubTab === tab
                            ? 'border-[#1668E8] text-[#1668E8]'
                            : 'border-transparent text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleAddSampleSalesRow}
                    className="mb-1.5 inline-flex items-center gap-1 bg-[#1668E8] hover:bg-[#1255C4] text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg transition-colors"
                  >
                    <Plus size={12} />
                    <span>수주 등록</span>
                  </button>
                </div>

                {/* Filter + Search */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <select
                    value={salesStatusFilter}
                    onChange={(e) => setSalesStatusFilter(e.target.value)}
                    className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-[#1668E8]"
                  >
                    <option value="전체">전체</option>
                    <option value="진행중">진행중</option>
                    <option value="완료">완료</option>
                  </select>
                  <div className="relative flex-1 min-w-[160px]">
                    <Search
                      size={12}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="text"
                      value={salesSearch}
                      onChange={(e) => setSalesSearch(e.target.value)}
                      placeholder="수주번호, 거래처명으로 검색"
                      className="w-full bg-white border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-700 outline-none focus:border-[#1668E8]"
                    />
                  </div>
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl border border-slate-200/80 overflow-x-auto">
                  <table className="w-full text-left border-collapse text-[11px]">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500">
                        <th className="py-2 px-2.5 w-8"></th>
                        <th className="py-2 px-2.5">수주번호</th>
                        <th className="py-2 px-2.5">거래처명</th>
                        <th className="py-2 px-2.5">수주일</th>
                        <th className="py-2 px-2.5">납기일</th>
                        <th className="py-2 px-2.5 text-right">상태</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredSalesRows.map((row) => (
                        <tr key={row.id} className="hover:bg-slate-50/70">
                          <td className="py-2 px-2.5">
                            <input
                              type="checkbox"
                              checked={row.checked}
                              onChange={() => handleToggleRowCheck(row.id)}
                              className="rounded border-slate-300 text-[#1668E8]"
                            />
                          </td>
                          <td className="py-2 px-2.5 font-mono text-[10.5px] text-slate-500 whitespace-nowrap">
                            {row.id}
                          </td>
                          <td className="py-2 px-2.5 font-bold text-[#0F172A] whitespace-nowrap">
                            {row.client}
                          </td>
                          <td className="py-2 px-2.5 text-slate-600 whitespace-nowrap">
                            {row.orderDate}
                          </td>
                          <td className="py-2 px-2.5 text-slate-600 whitespace-nowrap">
                            {row.dueDate}
                          </td>
                          <td className="py-2 px-2.5 text-right whitespace-nowrap">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                row.status === '완료'
                                  ? 'bg-emerald-50 text-emerald-600'
                                  : 'bg-blue-50 text-[#1668E8]'
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Split Onboarding Checklist & FAQ */}
      <section className="bg-[#F4F7FB] py-6 sm:py-7 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Checklist */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-extrabold text-[#1668E8] mb-2">
              도입 준비
            </span>
            <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight mb-2">
              지금, 이런 항목들을
              <br />
              미리 준비해보세요
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] font-medium mb-6">
              도입을 더 원활하게 진행할 수 있도록 기본 준비 사항을 정리했어요. ({completedCount}/{checklist.length} 완료)
            </p>

            <div className="space-y-2.5">
              {checklist.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklist(item.id)}
                  className="w-full bg-white hover:bg-blue-50/40 border border-slate-200/80 rounded-xl px-4 py-3.5 flex items-center gap-3 text-left transition-colors shadow-xs"
                >
                  <span
                    className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 transition-colors ${
                      item.checked
                        ? 'bg-[#10B981] border-[#10B981] text-white'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {item.checked && <Check size={13} strokeWidth={3} />}
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-bold ${
                      item.checked ? 'text-[#0F172A]' : 'text-slate-600'
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right FAQ */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-extrabold text-[#1668E8] mb-2">
              자주 묻는 질문
            </span>
            <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight mb-6">
              궁금한 점을 확인하세요
            </h2>

            <div className="space-y-2.5">
              {GUIDE_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-slate-50/60 transition-colors"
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
        </div>
      </section>

      {/* 6. Bottom Blue-Mint Gradient Banner (Image 1) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#1351D8] via-[#1668E8] to-[#2DD4BF] text-white">
        <div className="max-w-[1280px] mx-auto px-6 py-6 sm:py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-[26px] font-extrabold tracking-tight mb-1.5">
              지금, 도입 상담을 신청하세요
            </h2>
            <p className="text-xs sm:text-sm text-blue-50/90 font-medium">
              우리 회사의 업무와 목표에 맞는 도입 방안을 Linker X 전문가와 함께 설계해드립니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateView?.('contact')}
            className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-[#0F172A] font-bold text-sm px-6 py-3.5 rounded-lg shadow-md transition-all shrink-0"
          >
            <span>도입 상담 신청</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default GuidePage;
