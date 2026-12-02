import React, { useState, useMemo } from 'react';
import {
  Search,
  Monitor,
  Layers,
  Settings,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Headphones,
  Home,
  Receipt,
  ShoppingCart,
  Boxes,
  ShoppingBag,
  BarChart3,
  Play,
  FileText,
  X,
  Bell,
  Download
} from 'lucide-react';
import LinkerXLogo from './LinkerXLogo';

const QUICK_TAGS = ['로그인', '사용자 권한', '전표 등록', '리포트', '연동'];

const HELP_TOPICS = [
  {
    id: 'getting-started',
    title: '시작하기',
    desc: 'Linker X 도입 후, 기본 설정과 사용 준비를 안내합니다.',
    icon: Monitor,
    iconBg: 'bg-blue-50 text-[#1668E8]',
    steps: [
      '회사 기본 정보(사업자등록번호, 창고, 로고) 등록',
      '관리자 및 부서별 사용자 계정 생성',
      '기존 품목·거래처 엑셀 일괄 업로드',
      'PC 및 모바일 전용 앱(PWA) 바로가기 설치'
    ]
  },
  {
    id: 'core-guide',
    title: '주요 기능 안내',
    desc: '회계, 구매, 재고, 판매 등 핵심 기능별 사용법을 확인하세요.',
    icon: Layers,
    iconBg: 'bg-[#E0F7F4] text-[#0D9488]',
    steps: [
      '영업/수주: 거래처 특별단가 매칭 및 수주 전표 등록',
      '출고/상차: 차량별 상차 지시 및 바코드 검수',
      '재고관리: 창고별 실시간 재고·유통기한 LOT 추적',
      '전표/정산: 거래명세표 자동 생성 및 미수금 신호등 관리'
    ]
  },
  {
    id: 'settings-admin',
    title: '설정 및 관리',
    desc: '사용자, 권한, 조직, 연동 등 운영에 필요한 설정을 안내합니다.',
    icon: Settings,
    iconBg: 'bg-sky-50 text-[#0284C7]',
    steps: [
      '부서·직급별 메뉴 접근 권한 및 승인 라인 설정',
      '바코드 스캐너·라벨 프린터·POS 단말기 연결',
      '자동 알림(재고 부족, 미수금 초과) 수신 채널 설정',
      '보안 로그인 및 접속 이력 감사 로그 확인'
    ]
  }
];

const SUPPORT_FAQS = [
  {
    id: 1,
    tags: ['로그인', '기업', '도입'],
    q: 'Linker X는 어떤 기업에 적합한가요?',
    a: '식품 제조·가공 기업, 식자재 유통사, 프랜차이즈 본사 등 주문 접수부터 상차·배송·재고·미수금 정산까지 유기적인 연결이 필요한 모든 B2B 기업에 최적화되어 있습니다.'
  },
  {
    id: 2,
    tags: ['요금제', '구독'],
    q: '요금제는 어떻게 구성되어 있나요?',
    a: '기업 규모와 필요한 모듈(생산, 재고/물류, 영업/정산, 품질)에 따라 맞춤형 플랜으로 구성됩니다. 도입 문의를 남겨주시면 기업 환경에 맞는 최적의 견적을 안내해 드립니다.'
  },
  {
    id: 3,
    tags: ['로그인', '사용자 권한'],
    q: '사용자 추가 및 권한 설정은 어떻게 하나요?',
    a: '관리자 계정으로 [기준정보 > 사용자 및 권한 관리] 메뉴에 접속해 직원을 추가하고, 영업·물류·생산·회계 등 담당 직무별 열람 및 수정 권한을 세밀하게 지정할 수 있습니다.'
  },
  {
    id: 4,
    tags: ['전표 등록', '리포트', '데이터'],
    q: '기존 데이터를 Linker X로 가져올 수 있나요?',
    a: '네. 기존에 사용하시던 엑셀 품목표, 거래처 정보, 특별단가, 기초 재고 및 전표 이력을 표준 양식 또는 전담 엔지니어의 이관 지원을 통해 손쉽게 가져올 수 있습니다.'
  },
  {
    id: 5,
    tags: ['연동', '전표 등록', '리포트'],
    q: '다른 시스템과 연동이 가능한가요?',
    a: '바코드 스캐너, 라벨 프린터, POS 단말기 등 현장 하드웨어는 물론 쇼핑몰 주문 수집, 회계/세금계산서 연동 등 기업별 요구사항에 맞춘 API 연동을 지원합니다.'
  }
];

const USAGE_GUIDES = [
  {
    id: 'basic-setup',
    title: '기본 설정하기',
    icon: Play,
    summary: '초기 접속 후 회사 정보, 창고, 품목 및 거래처 기준정보를 등록하는 4단계 절차입니다.',
    details: [
      '1. 상단 로그인 후 [기준정보 > 회사 정보]에서 사업자 정보와 직인을 등록합니다.',
      '2. [창고 관리]에서 본사 창고 및 물류 센터 구역을 생성합니다.',
      '3. 엑셀 일괄 등록 기능으로 취급 품목과 거래처별 특별단가를 업로드합니다.'
    ]
  },
  {
    id: 'voucher-entry',
    title: '전표 등록하기',
    icon: FileText,
    summary: '주문 접수부터 출고, 거래명세표 및 매출 전표 자동 생성까지 한 번에 처리합니다.',
    details: [
      '1. [주문관리 > 수주 등록]에서 거래처와 품목, 납기일을 입력해 주문을 확정합니다.',
      '2. [출고/상차]에서 차량 배정 후 상차 완료를 누르면 재고가 자동 차감됩니다.',
      '3. 배송 완료와 동시에 매출 전표와 거래명세서가 자동으로 생성됩니다.'
    ]
  },
  {
    id: 'inventory-mgmt',
    title: '재고 관리하기',
    icon: Boxes,
    summary: '창고별 실시간 재고 파악과 안전재고 기반 자동 발주 기준을 설정하는 방법입니다.',
    details: [
      '1. [재고관리 > 재고 현황]에서 창고별 현재고와 적정 재고를 실시간 확인합니다.',
      '2. 안전재고 미만 품목은 붉은색 [부족] 배지로 표시되며 발주 추천 목록에 올라옵니다.',
      '3. LOT 및 유통기한 기준 선입선출(FEFO) 출고 지시로 폐기 손실을 예방합니다.'
    ]
  },
  {
    id: 'report-usage',
    title: '리포트 활용하기',
    icon: BarChart3,
    summary: '매출 추이, 품목별 출고량, 거래처 미수금 신호등 리포트를 엑셀과 대시보드로 확인합니다.',
    details: [
      '1. [대시보드]에서 일별·월별 출고량과 진행 중 주문 현황을 그래프로 확인합니다.',
      '2. [정산관리 > 미수금 신호등]에서 거래처별 수금율과 미수 잔액을 점검합니다.',
      '3. 모든 현황 테이블의 [엑셀 다운로드] 버튼으로 보고서용 CSV 파일을 즉시 추출합니다.'
    ]
  }
];

const SupportPage = ({ notices = [], onNavigateView, onOpenInstall }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [openFaqId, setOpenFaqId] = useState(null);
  const [activeGuideModal, setActiveGuideModal] = useState(null);

  const activeNotices = notices.filter((n) => n.isActive !== false).slice(0, 4);

  const effectiveQuery = (selectedTag || searchQuery).trim().toLowerCase();

  const filteredFaqs = useMemo(() => {
    if (!effectiveQuery) return SUPPORT_FAQS;
    return SUPPORT_FAQS.filter(
      (f) =>
        f.q.toLowerCase().includes(effectiveQuery) ||
        f.a.toLowerCase().includes(effectiveQuery) ||
        f.tags.some((t) => t.toLowerCase().includes(effectiveQuery))
    );
  }, [effectiveQuery]);

  const handleTagClick = (tag) => {
    if (selectedTag === tag) {
      setSelectedTag('');
      setSearchQuery('');
    } else {
      setSelectedTag(tag);
      setSearchQuery(tag);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSelectedTag('');
  };

  return (
    <div className="bg-white">
      {/* 1. Centered Search Hero (Image 2) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EDF5FF] via-[#F7FAFF] to-white border-b border-slate-200/70 py-6 sm:py-8">
        {/* Diagonal ribbon geometric accents */}
        <div className="pointer-events-none absolute -left-24 top-0 h-full w-72 -skew-x-12 bg-gradient-to-b from-[#38BDF8]/15 to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-80 overflow-hidden">
          <div className="absolute right-8 -top-12 h-80 w-24 rotate-45 bg-gradient-to-b from-[#38BDF8]/25 to-[#1668E8]/10 rounded-2xl" />
          <div className="absolute right-24 top-12 h-72 w-24 -rotate-45 bg-gradient-to-b from-[#22D3EE]/25 to-transparent rounded-2xl" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-xs font-extrabold text-[#1668E8] tracking-widest uppercase mb-2.5">
            LINKER X 고객지원
          </span>
          <h1 className="text-3xl sm:text-[42px] font-extrabold text-[#0F172A] tracking-tight mb-3">
            무엇을 도와드릴까요?
          </h1>
          <p className="text-sm sm:text-base text-[#475569] font-medium mb-8">
            Linker X 사용 중 궁금한 점이나 도움이 필요하신 내용을 검색해 보세요.
          </p>

          {/* Search Input Box */}
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200/90 p-1.5 shadow-[0_10px_30px_rgba(15,23,42,0.06)] flex items-center gap-2 mb-5"
          >
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (!e.target.value) setSelectedTag('');
                }}
                placeholder="궁금한 내용을 검색해 주세요."
                className="w-full pl-10 pr-3 py-2.5 text-sm text-[#0F172A] outline-none bg-transparent placeholder:text-slate-400"
              />
            </div>
            <button
              type="submit"
              className="bg-[#1668E8] hover:bg-[#1255C4] text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-colors shrink-0"
            >
              검색
            </button>
          </form>

          {/* Quick Tag Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="font-bold text-slate-500 mr-1">자주 찾는 도움말</span>
            {QUICK_TAGS.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagClick(tag)}
                  className={`px-3 py-1 rounded-full font-semibold border transition-colors ${
                    active
                      ? 'bg-[#1668E8] text-white border-[#1668E8]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-[#1668E8] hover:text-[#1668E8]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Quick Help 3 Cards ("빠르게 찾는 도움말") */}
      <section className="bg-white py-6 sm:py-7 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight mb-1.5">
              빠르게 찾는 도움말
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-medium">
              자주 문의하시는 내용을 주제별로 확인해 보세요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HELP_TOPICS.map((topic) => {
              const Icon = topic.icon;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() =>
                    setActiveGuideModal({
                      title: topic.title,
                      summary: topic.desc,
                      details: topic.steps,
                      showInstallCta: topic.id === 'getting-started'
                    })
                  }
                  className="bg-white hover:bg-[#F8FAFC] border border-slate-200/90 hover:border-blue-300 rounded-2xl p-6 text-left shadow-xs hover:shadow-md transition-all flex items-end justify-between gap-4"
                >
                  <div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${topic.iconBg}`}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0F172A] mb-1.5">{topic.title}</h3>
                    <p className="text-xs sm:text-[13px] text-[#64748B] font-medium leading-relaxed">
                      {topic.desc}
                    </p>
                  </div>
                  <ChevronRight size={18} className="text-slate-400 shrink-0 mb-1" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Split FAQ Accordion + Live Notices */}
      <section className="bg-[#F4F7FB] py-6 sm:py-7 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight mb-2">
              자주 묻는 질문 (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] font-medium leading-relaxed">
              가장 많이 궁금해하시는 내용을 간단히 확인해 보세요.
            </p>
            {effectiveQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTag('');
                }}
                className="mt-4 text-xs font-bold text-[#1668E8] hover:underline"
              >
                검색 필터 초기화 ({filteredFaqs.length}건 표시 중)
              </button>
            )}
          </div>

          <div className="lg:col-span-8 space-y-2.5">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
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
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[#1668E8] font-extrabold text-sm shrink-0">Q</span>
                        <span className="text-xs sm:text-sm font-bold text-[#0F172A]">{faq.q}</span>
                      </div>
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
              })
            ) : (
              <div className="bg-white rounded-xl border border-slate-200/80 p-8 text-center text-sm text-slate-500 font-medium">
                &quot;{searchQuery}&quot;에 해당하는 도움말이 없습니다. 아래 문의하기를 통해 질문해 주세요.
              </div>
            )}

            {/* Live Firestore System Notices (if any) */}
            {activeNotices.length > 0 && (
              <div className="pt-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#0F172A] mb-2.5">
                  <Bell size={14} className="text-[#1668E8]" />
                  <span>최신 시스템 공지사항</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeNotices.map((notice) => (
                    <div
                      key={notice.id}
                      className="bg-white rounded-xl border border-slate-200/80 p-3.5 text-xs shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            notice.type === 'alert'
                              ? 'bg-red-50 text-red-600'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {notice.type === 'alert' ? '긴급' : '안내'}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {notice.createdAt ? String(notice.createdAt).split('T')[0] : ''}
                        </span>
                      </div>
                      <div className="font-bold text-[#0F172A] truncate">{notice.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Usage Guide Showcase ("Linker X, 이렇게 활용해 보세요") */}
      <section className="bg-white py-6 sm:py-7">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-6">
            <div className="lg:col-span-5">
              <span className="inline-block text-xs font-extrabold text-[#1668E8] mb-2">
                사용 가이드
              </span>
              <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight mb-3">
                Linker X, 이렇게 활용해 보세요
              </h2>
              <p className="text-sm text-[#475569] font-medium leading-relaxed mb-6">
                도입부터 실무 활용까지,
                <br />
                단계별 가이드를 통해 쉽고 빠르게 익힐 수 있습니다.
              </p>
              <button
                type="button"
                onClick={() =>
                  setActiveGuideModal({
                    title: 'Linker X 전체 사용 가이드',
                    summary: '기본 설정부터 전표, 재고, 리포트 활용까지 핵심 실무 가이드입니다.',
                    details: USAGE_GUIDES.map((g) => `${g.title}: ${g.summary}`),
                    showInstallCta: true
                  })
                }
                className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-[#1668E8] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg border border-blue-200 transition-colors"
              >
                <span>사용 가이드 전체보기</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Right Interactive Usage Guide Window */}
            <div className="lg:col-span-7 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[540px]">
                {/* Soft cyan ambient card behind */}
                <div className="hidden sm:block absolute -right-4 -top-4 -bottom-4 left-12 rounded-3xl bg-gradient-to-tr from-[#38BDF8]/15 to-[#2DD4BF]/20 pointer-events-none" />

                <div className="relative rounded-2xl bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)] border border-slate-200/90 overflow-hidden flex">
                  {/* Dark Sidebar */}
                  <div className="w-28 sm:w-32 bg-[#111C33] text-slate-300 p-3.5 shrink-0">
                    <div className="mb-4">
                      <LinkerXLogo variant="dark" size="sm" />
                    </div>
                    <div className="space-y-1">
                      {[
                        { label: '홈', icon: Home, active: true },
                        { label: '회계', icon: Receipt },
                        { label: '구매', icon: ShoppingCart },
                        { label: '재고', icon: Boxes },
                        { label: '판매', icon: ShoppingBag },
                        { label: '리포트', icon: BarChart3 }
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold ${
                              item.active ? 'bg-white/10 text-white' : 'text-slate-400'
                            }`}
                          >
                            <Icon size={12} />
                            <span>{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Guide Items List */}
                  <div className="flex-1 bg-[#F8FAFC] p-5 min-w-0">
                    <div className="text-sm font-extrabold text-[#0F172A] mb-3.5">사용 가이드</div>
                    <div className="space-y-2.5">
                      {USAGE_GUIDES.map((guide) => {
                        const Icon = guide.icon;
                        return (
                          <button
                            key={guide.id}
                            type="button"
                            onClick={() =>
                              setActiveGuideModal({
                                title: guide.title,
                                summary: guide.summary,
                                details: guide.details,
                                showInstallCta: guide.id === 'basic-setup'
                              })
                            }
                            className="w-full bg-white hover:bg-blue-50/50 border border-slate-200/80 rounded-xl px-3.5 py-2.5 flex items-center justify-between text-left transition-colors shadow-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-7 h-7 rounded-lg bg-[#EFF6FF] text-[#1668E8] flex items-center justify-center shrink-0">
                                <Icon size={14} />
                              </span>
                              <span className="text-xs font-bold text-[#0F172A]">{guide.title}</span>
                            </div>
                            <ChevronRight size={14} className="text-slate-400" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5. Soft Blue-Cyan Help Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#EEF5FF] via-[#EFF9FF] to-[#DFF5FB] border border-blue-100 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white text-[#1668E8] flex items-center justify-center shadow-xs shrink-0">
                <Headphones size={22} />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0F172A]">더 도움이 필요하신가요?</h3>
                <p className="text-xs sm:text-sm text-[#475569] font-medium mt-0.5">
                  원하는 방식으로 Linker X 전문가의 지원을 받아보세요.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigateView?.('contact')}
              className="inline-flex items-center gap-2 bg-[#1668E8] hover:bg-[#1255C4] text-white font-bold text-sm px-6 py-3 rounded-xl shadow-sm transition-colors shrink-0"
            >
              <span>문의하기</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* Guide Detail Modal */}
      {activeGuideModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveGuideModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <h3 className="text-lg font-extrabold text-[#0F172A]">{activeGuideModal.title}</h3>
              <button
                type="button"
                onClick={() => setActiveGuideModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#475569] font-medium mb-4 leading-relaxed">
              {activeGuideModal.summary}
            </p>

            <div className="space-y-2.5 mb-6">
              {activeGuideModal.details.map((line, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8FAFC] border border-slate-200/70 rounded-xl px-4 py-3 text-xs sm:text-[13px] font-semibold text-[#0F172A]"
                >
                  {line}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {activeGuideModal.showInstallCta && onOpenInstall ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveGuideModal(null);
                    onOpenInstall();
                  }}
                  className="inline-flex items-center gap-1.5 bg-[#E0F7F4] hover:bg-teal-100 text-[#0D9488] font-bold text-xs px-4 py-2.5 rounded-lg transition-colors"
                >
                  <Download size={14} />
                  <span>링커엑스 앱 설치하기</span>
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() => setActiveGuideModal(null)}
                className="px-5 py-2.5 rounded-lg bg-[#1668E8] hover:bg-[#1255C4] text-white text-xs font-bold transition-colors"
              >
                확인
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportPage;
