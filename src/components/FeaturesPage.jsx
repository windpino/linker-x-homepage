import React, { useState, useMemo } from 'react';
import {
  Tag,
  Truck,
  Monitor,
  Boxes,
  TrafficCone,
  FileText,
  RefreshCw,
  ClipboardCheck,
  Link2,
  BarChart3,
  ArrowRight,
  ChevronRight,
  Check,
  Search,
  Download,
  Home,
  ShoppingBag,
  ShoppingCart,
  Receipt,
  LayoutDashboard,
  Database,
  Bell,
  User,
  Layers,
  Calendar
} from 'lucide-react';
import LinkerXLogo from './LinkerXLogo';

const CORE_FEATURES = [
  {
    id: 'pricing',
    title: '특별단가',
    shortDesc: '거래처·상품별 맞춤 단가를 유연하게 설정하고 정확하게 관리합니다.',
    icon: Tag,
    iconBg: 'bg-blue-50 text-[#1668E8]',
    headline: '거래처 등급·계약별 자동 단가 매칭',
    summary:
      '거래처마다 다른 납품 단가와 행사 할인율을 사전에 등록하면, 주문 입력 시 별도 확인 없이 정확한 단가가 자동 적용됩니다.',
    bullets: [
      '거래처별·품목별 개별 특별단가 및 적용 기간 관리',
      '주문 및 명세서 발행 시 단가 자동 불러오기',
      '단가 변동 이력 및 마진율 실시간 조회'
    ],
    sidebarKey: 'orders',
    erpTitle: '특별단가 관리',
    subTabs: ['단가표 현황', '거래처별 단가', '할인 정책', '변경 이력'],
    warehouses: ['전체 등급', 'VIP 거래처', '대리점', '직영점'],
    columns: ['거래처명', '상품명', '기본단가', '적용단가', '구분'],
    rows: [
      { col1: '한빛유통', col2: '프리미엄 원두 1kg', col3: '24,000원', col4: '21,500원', warehouse: 'VIP 거래처', status: '적용중', tone: 'green' },
      { col1: '대성식품', col2: '드립백 10입', col3: '12,000원', col4: '10,800원', warehouse: '대리점', status: '적용중', tone: 'green' },
      { col1: '나무마트', col2: '종이컵 12oz', col3: '32,000원', col4: '29,500원', warehouse: '대리점', status: '할인중', tone: 'blue' },
      { col1: '프레시카페', col2: '시럽 바닐라 1L', col3: '15,000원', col4: '13,500원', warehouse: '직영점', status: '적용중', tone: 'green' }
    ]
  },
  {
    id: 'loading',
    title: '상차 시스템',
    shortDesc: '주문별 상차 계획부터 실 상차 처리까지 체계적으로 관리합니다.',
    icon: Truck,
    iconBg: 'bg-sky-50 text-[#0284C7]',
    headline: '차량별 배차와 상차 검수를 한 번에',
    summary:
      '당일 출고할 주문을 차량·코스별로 묶어 상차 지시서를 생성하고, 누락이나 오상차 없이 정확히 적재 완료를 처리합니다.',
    bullets: [
      '배송 권역·차량 톤수별 자동 상차 배정',
      '모바일 스캔을 통한 상차 수량 실시간 확인',
      '상차 완료 즉시 배송 추적 및 전표 연계'
    ],
    sidebarKey: 'loading',
    erpTitle: '출고/상차 관리',
    subTabs: ['상차 대기', '상차 완료', '배차 계획', '차량 현황'],
    warehouses: ['전체 차량', '1호차(경기)', '2호차(서울)', '3호차(충청)'],
    columns: ['상차번호', '차량/기사', '적재 품목', '총 수량', '상차 상태'],
    rows: [
      { col1: 'LD-250124-01', col2: '12가 3456 (김민수)', col3: '원두 외 4종', col4: '180 box', warehouse: '1호차(경기)', status: '상차완료', tone: 'green' },
      { col1: 'LD-250124-02', col2: '34나 7890 (박지훈)', col3: '드립백 외 2종', col4: '95 box', warehouse: '2호차(서울)', status: '상차중', tone: 'blue' },
      { col1: 'LD-250124-03', col2: '56다 1122 (이서준)', col3: '우유 1L (12팩)', col4: '240 box', warehouse: '3호차(충청)', status: '대기', tone: 'amber' }
    ]
  },
  {
    id: 'weborder',
    title: '홈페이지 주문',
    shortDesc: '거래처가 웹에서 직접 주문할 수 있는 전용 주문 환경을 제공합니다.',
    icon: Monitor,
    iconBg: 'bg-teal-50 text-[#0D9488]',
    headline: '전화·카톡 발주 없는 24시간 웹 수주 포털',
    summary:
      '거래처 담당자가 전용 웹 화면에 로그인해 계약 단가로 상품을 장바구니에 담아 발주하면 ERP 주문으로 즉시 접수됩니다.',
    bullets: [
      '거래처별 전용 상품 카탈로그 및 단가 노출',
      '자주 시키는 품목 즐겨찾기 및 원클릭 재주문',
      '주문 즉시 본사 ERP 수주 및 출고 대기 반영'
    ],
    sidebarKey: 'orders',
    erpTitle: '주문 관리 (웹 수주)',
    subTabs: ['웹 주문 접수', '승인 대기', '출고 연계', '주문 이력'],
    warehouses: ['전체 경로', '웹 포털', '모바일 앱', '직접 입력'],
    columns: ['주문번호', '거래처명', '주문 품목', '주문금액', '접수상태'],
    rows: [
      { col1: 'WO-250124-11', col2: '블루빈 로스터리', col3: '프리미엄 원두 외 3건', col4: '2,450,000원', warehouse: '웹 포털', status: '접수완료', tone: 'green' },
      { col1: 'WO-250124-12', col2: '그린마트 서초점', col3: '우유 1L 외 5건', col4: '1,820,000원', warehouse: '모바일 앱', status: '출고대기', tone: 'blue' },
      { col1: 'WO-250124-13', col2: '데일리키친', col3: '종이컵 12oz 외 2건', col4: '960,000원', warehouse: '웹 포털', status: '승인완료', tone: 'green' }
    ]
  },
  {
    id: 'inventory',
    title: '자동 재고',
    shortDesc: '입출고, 주문, 발주가 실시간으로 반영되어 항상 정확한 재고를 유지합니다.',
    icon: Boxes,
    iconBg: 'bg-blue-50 text-[#1668E8]',
    headline: '실시간 반영으로 항상 정확한 재고 관리',
    summary:
      '입출고, 주문, 발주 등 모든 거래가 자동으로 연결되어 재고 수량이 실시간으로 업데이트됩니다. 수기 관리 없이도 정확하고 안정적인 재고 운영이 가능합니다.',
    bullets: [
      '입출고·주문 연동으로 실시간 재고 반영',
      '적정 재고 기준 기반의 발주 연계',
      '재고 부족·과잉 사전 알림으로 안정적 운영'
    ],
    sidebarKey: 'inventory',
    erpTitle: '재고관리',
    subTabs: ['재고 현황', '입출고 내역', '재고 알림', '재고 기준'],
    warehouses: ['전체 창고', '본사창고', '제1창고', '제2창고'],
    columns: ['상품코드', '상품명', '창고', '현재 재고', '적정 재고', '재고 상태'],
    rows: [
      { col1: 'P1001', col2: '프리미엄 원두 1kg', col3: '본사창고', col4: '420', col5: '300', warehouse: '본사창고', status: '정상', tone: 'green' },
      { col1: 'P1002', col2: '드립백 10입', col3: '본사창고', col4: '86', col5: '150', warehouse: '본사창고', status: '부족', tone: 'red' },
      { col1: 'P1003', col2: '종이컵 12oz (1,000개)', col3: '제2창고', col4: '2,400', col5: '1,500', warehouse: '제2창고', status: '정상', tone: 'green' },
      { col1: 'P1004', col2: '시럽 바닐라 1L', col3: '본사창고', col4: '60', col5: '100', warehouse: '본사창고', status: '부족', tone: 'red' },
      { col1: 'P1005', col2: '우유 1L (12팩)', col3: '제2창고', col4: '1,080', col5: '800', warehouse: '제2창고', status: '정상', tone: 'green' }
    ]
  },
  {
    id: 'receivable',
    title: '미수금 신호등',
    shortDesc: '거래처별 미수금 상태를 신호등으로 직관적으로 확인하고 리스크를 미리 관리합니다.',
    icon: TrafficCone,
    iconBg: 'bg-emerald-50 text-emerald-600',
    headline: '여신 한도와 연체 리스크를 신호등으로 한눈에',
    summary:
      '거래처별 매출액, 입금액, 미수 잔액과 연체 일수를 분석해 정상(초록)·주의(노랑)·위험(빨강) 신호등으로 즉시 표시합니다.',
    bullets: [
      '거래처별 여신 한도 초과 시 출고 제한 알림',
      '수금 예정일 기준 자동 연체 리스크 분류',
      '미수금 명세서 및 입금 안내 원클릭 확인'
    ],
    sidebarKey: 'settlement',
    erpTitle: '정산관리 (미수금)',
    subTabs: ['미수금 신호등', '입금 내역', '여신 설정', '월별 마감'],
    warehouses: ['전체 상태', '정상', '주의', '위험'],
    columns: ['거래처명', '당월 매출', '수금액', '미수 잔액', '신호등'],
    rows: [
      { col1: '한빛유통', col2: '12,400,000원', col3: '12,400,000원', col4: '0원', warehouse: '정상', status: '정상', tone: 'green' },
      { col1: '대성식품', col2: '8,200,000원', col3: '6,400,000원', col4: '1,800,000원', warehouse: '주의', status: '주의', tone: 'amber' },
      { col1: '우성푸드', col2: '5,900,000원', col3: '2,100,000원', col4: '3,800,000원', warehouse: '위험', status: '위험', tone: 'red' }
    ]
  },
  {
    id: 'statement',
    title: '명세서·전표',
    shortDesc: '거래 내역을 기준으로 명세서와 전표를 자동 생성해 정산 업무를 간소화합니다.',
    icon: FileText,
    iconBg: 'bg-blue-50 text-[#1668E8]',
    headline: '출고 완료 즉시 매출 전표·거래명세서 자동 발행',
    summary:
      '수기 작성이나 이중 입력 없이 배송·출고 데이터를 기반으로 매출 전표와 거래명세표를 자동 생성하여 회계 정산까지 연결합니다.',
    bullets: [
      '출고 확정과 동시에 거래명세서·매출전표 생성',
      'PDF 출력, 모바일 전송 및 전자 인수 서명 지원',
      '세금계산서 발행용 월 마감 집계표 자동 작성'
    ],
    sidebarKey: 'settlement',
    erpTitle: '명세서·전표 관리',
    subTabs: ['전표 목록', '명세서 발행', '세금계산서', '반품 전표'],
    warehouses: ['전체 전표', '발행완료', '대기중'],
    columns: ['전표번호', '거래처명', '발행일자', '합계금액', '상태'],
    rows: [
      { col1: 'SI-250124-001', col2: '한빛유통', col3: '2025-01-24', col4: '3,200,000원', warehouse: '발행완료', status: '발행완료', tone: 'green' },
      { col1: 'SI-250124-002', col2: '대성식품', col3: '2025-01-24', col4: '1,800,000원', warehouse: '발행완료', status: '발행완료', tone: 'green' },
      { col1: 'SI-250124-003', col2: '나무마트', col3: '2025-01-24', col4: '2,500,000원', warehouse: '대기중', status: '검토중', tone: 'blue' }
    ]
  },
  {
    id: 'autopurchase',
    title: '자동 발주',
    shortDesc: '재고 기준과 수요에 따라 필요한 수량을 자동으로 산출해 발주를 생성합니다.',
    icon: RefreshCw,
    iconBg: 'bg-emerald-50 text-emerald-600',
    headline: '안전재고 미달 품목 자동 감지 및 발주서 생성',
    summary:
      '현재고와 출고 예정 수량을 비교해 부족이 예상되는 원부자재와 상품을 자동 계산하고, 주거래 공급처별 발주서를 원클릭으로 생성합니다.',
    bullets: [
      '적정재고 이하 품목 자동 발주 추천 리스트 생성',
      '공급처별 매입 단가 및 리드타임 자동 반영',
      '발주 승인 후 입고 검수·재고 증가 자동 연계'
    ],
    sidebarKey: 'purchase',
    erpTitle: '발주관리 (자동 발주)',
    subTabs: ['발주 추천', '발주 현황', '입고 검수', '공급처 관리'],
    warehouses: ['전체 공급처', '코리안빈스', '한빛패키징', '프레시데어리'],
    columns: ['품목명', '공급처', '현재고', '추천 발주량', '상태'],
    rows: [
      { col1: '드립백 10입', col2: '코리안빈스', col3: '86', col4: '200 box', warehouse: '코리안빈스', status: '발주필요', tone: 'red' },
      { col1: '시럽 바닐라 1L', col2: '한빛패키징', col3: '60', col4: '120 EA', warehouse: '한빛패키징', status: '발주필요', tone: 'red' },
      { col1: '우유 1L (12팩)', col2: '프레시데어리', col3: '1,080', col4: '0', warehouse: '프레시데어리', status: '충분', tone: 'green' }
    ]
  },
  {
    id: 'assignment',
    title: '주문서 배정',
    shortDesc: '주문 건을 기준으로 출고, 상차, 담당자까지 효율적으로 배정합니다.',
    icon: ClipboardCheck,
    iconBg: 'bg-blue-50 text-[#1668E8]',
    headline: '주문 접수와 동시에 창고·배송 담당자 자동 배정',
    summary:
      '거래처 지역, 출고 창고, 상품 특성에 따라 접수된 주문을 담당 직원과 배송 기사에게 자동으로 분배해 누락 없는 처리를 돕습니다.',
    bullets: [
      '지역·창고별 주문 자동 라우팅 및 담당자 지정',
      '피킹·검수·상차 단계별 처리 현황 실시간 확인',
      '긴급 주문 우선 배정 및 처리 지연 알림'
    ],
    sidebarKey: 'orders',
    erpTitle: '주문서 배정 현황',
    subTabs: ['미배정 주문', '배정 완료', '담당자별 현황'],
    warehouses: ['전체 담당자', '김민수', '박지훈', '이서준'],
    columns: ['주문번호', '거래처명', '배송지역', '담당자', '배정상태'],
    rows: [
      { col1: 'SO-250124-001', col2: '한빛유통', col3: '서울·경기', col4: '김민수', warehouse: '김민수', status: '배정완료', tone: 'green' },
      { col1: 'SO-250124-002', col2: '대성식품', col3: '인천·부천', col4: '박지훈', warehouse: '박지훈', status: '배정완료', tone: 'green' },
      { col1: 'SO-250124-003', col2: '나무마트', col3: '대전·충청', col4: '이서준', warehouse: '이서준', status: '확인중', tone: 'blue' }
    ]
  },
  {
    id: 'oneclick',
    title: '원클릭 업무 연결',
    shortDesc: '주문, 재고, 발주, 정산 등 주요 업무를 한 흐름으로 연결해 반복 업무를 줄입니다.',
    icon: Link2,
    iconBg: 'bg-cyan-50 text-[#0EA5E9]',
    headline: '단 한 번의 입력으로 전 부서 데이터 실시간 동기화',
    summary:
      '영업에서 주문을 확정하면 물류 출고지시, 재고 차감, 매출 전표, 미수금 반영까지 모든 후속 프로세스가 끊김 없이 이어집니다.',
    bullets: [
      '주문 → 출고 → 배송 → 전표 원클릭 상태 전환',
      '부서 간 엑셀 파일 전달 및 재입력 작업 제거',
      '모든 변경 이력 자동 로깅 및 추적'
    ],
    sidebarKey: 'home',
    erpTitle: '원클릭 업무 연결',
    subTabs: ['연결 프로세스', '자동화 규칙', '처리 로그'],
    warehouses: ['전체 단계', '주문연계', '물류연계', '회계연계'],
    columns: ['연결 단계', '트리거 작업', '자동 실행 결과', '소요시간', '상태'],
    rows: [
      { col1: '주문 → 출고', col2: '수주 확정 클릭', col3: '피킹·상차 지시서 생성', col4: '즉시', warehouse: '주문연계', status: '연동중', tone: 'green' },
      { col1: '출고 → 재고', col2: '상차 완료 처리', col3: '창고별 재고 실시간 차감', col4: '즉시', warehouse: '물류연계', status: '연동중', tone: 'green' },
      { col1: '배송 → 전표', col2: '도착 서명 완료', col3: '매출 전표·미수금 자동 반영', col4: '즉시', warehouse: '회계연계', status: '연동중', tone: 'green' }
    ]
  },
  {
    id: 'dashboard',
    title: '관제 대시보드',
    shortDesc: '주문, 출고, 재고, 미수금 등 핵심 현황을 한눈에 확인하고 빠르게 대응할 수 있습니다.',
    icon: BarChart3,
    iconBg: 'bg-blue-50 text-[#1668E8]',
    headline: '경영진과 실무자를 위한 실시간 통합 관제센터',
    summary:
      '일별 출고량, 부족 재고, 진행 중 주문, 거래처 미수금 추이를 단일 화면에 집약해 빠르고 정확한 경영 의사결정을 지원합니다.',
    bullets: [
      '매출·출고·재고·미수금 핵심 KPI 실시간 카드 제공',
      '이상 징후(재고 부족, 연체 거래처) 즉시 하이라이트',
      'PC 및 모바일 어디서나 동일한 실시간 대시보드 확인'
    ],
    sidebarKey: 'dashboard',
    erpTitle: '통합 관제 대시보드',
    subTabs: ['실시간 요약', '매출 분석', '물류 리포트'],
    warehouses: ['전체 지점', '본사', '수도권 센터'],
    columns: ['관제 항목', '당일 실적', '목표 대비', '담당 부서', '상태'],
    rows: [
      { col1: '금일 수주 접수', col2: '48건 / 28,400,000원', col3: '112%', col4: '영업관리팀', warehouse: '본사', status: '정상', tone: 'green' },
      { col1: '차량 출고 완료', col2: '42건 (87.5%)', col3: '96%', col4: '물류운영팀', warehouse: '수도권 센터', status: '진행중', tone: 'blue' },
      { col1: '안전재고 미달', col2: '2개 품목', col3: '주의 필요', col4: '구매자재팀', warehouse: '본사', status: '점검필요', tone: 'amber' }
    ]
  }
];

const ERP_SIDEBAR_NAV = [
  { key: 'home', label: '홈', icon: Home },
  { key: 'orders', label: '주문관리', icon: ShoppingBag },
  { key: 'inventory', label: '재고관리', icon: Boxes },
  { key: 'purchase', label: '발주관리', icon: ShoppingCart },
  { key: 'loading', label: '출고/상차', icon: Truck },
  { key: 'settlement', label: '정산관리', icon: Receipt },
  { key: 'dashboard', label: '대시보드', icon: LayoutDashboard },
  { key: 'master', label: '기준정보', icon: Database }
];

const pillToneClass = (tone) => {
  if (tone === 'green') return 'bg-emerald-50 text-emerald-600 border border-emerald-200/80';
  if (tone === 'red') return 'bg-red-50 text-red-500 border border-red-200/80';
  if (tone === 'amber') return 'bg-amber-50 text-amber-600 border border-amber-200/80';
  return 'bg-blue-50 text-[#1668E8] border border-blue-200/80';
};

const FeaturesPage = ({ onOpenDemo }) => {
  const [selectedFeatureId, setSelectedFeatureId] = useState('inventory');
  const [selectedSubTab, setSelectedSubTab] = useState(0);
  const [warehouseFilter, setWarehouseFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [exportNotice, setExportNotice] = useState('');

  const activeFeature = useMemo(
    () => CORE_FEATURES.find((f) => f.id === selectedFeatureId) || CORE_FEATURES[3],
    [selectedFeatureId]
  );

  const handleSelectFeature = (id) => {
    setSelectedFeatureId(id);
    setSelectedSubTab(0);
    setWarehouseFilter('ALL');
    setSearchTerm('');
    setExportNotice('');
  };

  const filteredRows = useMemo(() => {
    return activeFeature.rows.filter((row) => {
      const matchFilter = warehouseFilter === 'ALL' || row.warehouse === warehouseFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchQuery =
        !q ||
        [row.col1, row.col2, row.col3, row.col4, row.col5, row.status]
          .filter(Boolean)
          .some((val) => String(val).toLowerCase().includes(q));
      return matchFilter && matchQuery;
    });
  }, [activeFeature, warehouseFilter, searchTerm]);

  const handleExportCsv = () => {
    const header = activeFeature.columns.join(',');
    const body = filteredRows
      .map((r) =>
        [r.col1, r.col2, r.col3, r.col4, r.col5, r.status]
          .filter((_, idx) => idx < activeFeature.columns.length - 1)
          .concat(r.status)
          .map((cell) => `"${String(cell || '').replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n');
    const csv = '\uFEFF' + header + '\n' + body;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `LinkerX_${activeFeature.title}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportNotice(`${activeFeature.title} 목록(${filteredRows.length}건)을 CSV로 다운로드했습니다.`);
    setTimeout(() => setExportNotice(''), 3000);
  };

  const scrollToGrid = () => {
    const el = document.getElementById('core-features-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Section (Image 5) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F6FAFF] via-[#FFFFFF] to-[#EBF3FF] border-b border-slate-200/70">
        {/* Ambient wavy glow background */}
        <div className="pointer-events-none absolute -right-24 -top-24 w-[620px] h-[620px] rounded-full bg-gradient-to-tr from-[#38BDF8]/18 via-[#1668E8]/12 to-transparent blur-3xl" />
        <div className="pointer-events-none absolute right-20 bottom-0 w-[440px] h-[220px] rounded-full bg-[#22D3EE]/15 blur-3xl" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <span className="inline-block text-sm font-bold text-[#1668E8] tracking-tight mb-3">
                B2B 비즈니스를 위한 ERP, Linker X
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-[1.2] mb-5">
                복잡한 업무를
                <br />
                더 간결하게
              </h1>
              <p className="text-base sm:text-[17px] text-[#475569] font-medium leading-relaxed mb-8 max-w-md">
                주문부터 재고, 발주, 정산까지
                <br />
                흩어진 업무를 하나로 연결하는 B2B ERP입니다.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex items-center gap-2 bg-[#1668E8] hover:bg-[#1255C4] text-white font-bold text-sm sm:text-[15px] px-7 py-3.5 rounded-lg shadow-[0_8px_22px_rgba(22,104,232,0.28)] transition-all hover:-translate-y-0.5"
                >
                  <span>상담 신청하기</span>
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={scrollToGrid}
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#0F172A] font-bold text-sm sm:text-[15px] px-6 py-3.5 rounded-lg border border-slate-300 shadow-xs transition-all hover:-translate-y-0.5"
                >
                  <span>주요 기능 보기</span>
                </button>
              </div>
            </div>

            {/* Right Connected Orbital X Hub Visual */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[440px] h-[290px] sm:h-[320px] flex items-center justify-center">
                {/* Orbital ring & curves */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 440 320"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="feat-orbit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#1668E8" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="220" cy="160" rx="175" ry="110" stroke="url(#feat-orbit-grad)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M90 85 Q160 120 220 160" stroke="#93C5FD" strokeWidth="1.5" />
                  <path d="M255 55 Q235 110 220 160" stroke="#7DD3FC" strokeWidth="1.5" />
                  <path d="M365 115 Q295 140 220 160" stroke="#93C5FD" strokeWidth="1.5" />
                  <path d="M345 235 Q280 200 220 160" stroke="#5EEAD4" strokeWidth="1.5" />
                  <path d="M220 160 Q145 215 110 245" stroke="#93C5FD" strokeWidth="1.5" />
                </svg>

                {/* Center Glowing X Hub */}
                <div className="relative z-10 w-24 h-24 rounded-3xl bg-white shadow-[0_20px_50px_rgba(22,104,232,0.22)] border border-blue-100 flex items-center justify-center">
                  <svg width="52" height="52" viewBox="0 0 36 36" fill="none">
                    <path d="M4.5 5.5H12.2L19.4 15.1L15.4 20.3L4.5 5.5Z" fill="#1E40AF" />
                    <path d="M16.6 15.7L20.6 20.9L31.5 30.5H23.8L16.6 20.9V15.7Z" fill="#0EA5E9" />
                    <path d="M23.8 5.5H31.5L12.2 30.5H4.5L23.8 5.5Z" fill="#22D3EE" />
                  </svg>
                </div>

                {/* 5 Floating Module Icons */}
                <button
                  type="button"
                  onClick={() => {
                    handleSelectFeature('inventory');
                    scrollToGrid();
                  }}
                  title="자동 재고"
                  className="absolute left-8 sm:left-12 top-10 w-13 h-13 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center text-[#1668E8] hover:scale-110 transition-transform"
                >
                  <Boxes size={22} />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleSelectFeature('loading');
                    scrollToGrid();
                  }}
                  title="상차 시스템"
                  className="absolute right-32 sm:right-36 top-4 w-12 h-12 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center text-[#0EA5E9] hover:scale-110 transition-transform"
                >
                  <Truck size={20} />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleSelectFeature('weborder');
                    scrollToGrid();
                  }}
                  title="홈페이지 주문"
                  className="absolute right-4 sm:right-6 top-20 w-13 h-13 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center text-[#0F172A] hover:scale-110 transition-transform"
                >
                  <Monitor size={21} />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleSelectFeature('oneclick');
                    scrollToGrid();
                  }}
                  title="원클릭 업무 연결"
                  className="absolute right-10 sm:right-12 bottom-10 w-13 h-13 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center text-[#0D9488] hover:scale-110 transition-transform"
                >
                  <Layers size={21} />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleSelectFeature('dashboard');
                    scrollToGrid();
                  }}
                  title="관제 대시보드"
                  className="absolute left-16 sm:left-20 bottom-6 w-12 h-12 rounded-2xl bg-white shadow-lg border border-slate-100 flex items-center justify-center text-[#1668E8] hover:scale-110 transition-transform"
                >
                  <BarChart3 size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 10-Card Core Features Interactive Grid */}
      <section id="core-features-grid" className="bg-white py-6 sm:py-7 border-b border-slate-200/70">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <span className="inline-block text-xs font-extrabold text-[#1668E8] tracking-widest uppercase mb-2">
              CORE FEATURES
            </span>
            <h2 className="text-2xl sm:text-[32px] font-extrabold text-[#0F172A] tracking-tight mb-3">
              Linker X의 핵심 기능
            </h2>
            <p className="text-sm sm:text-[15px] text-[#475569] font-medium">
              B2B 비즈니스에 필요한 주요 업무를 하나의 ERP로 쉽고 효율적으로 관리하세요.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CORE_FEATURES.map((feat) => {
              const Icon = feat.icon;
              const isSelected = feat.id === activeFeature.id;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => handleSelectFeature(feat.id)}
                  className={`relative text-left rounded-2xl p-5 transition-all flex flex-col justify-between min-h-[190px] border ${
                    isSelected
                      ? 'bg-[#EEF5FF] border-2 border-[#1668E8] shadow-[0_12px_28px_rgba(22,104,232,0.14)] -translate-y-0.5'
                      : 'bg-white border-slate-200/90 hover:border-blue-300 hover:shadow-md'
                  }`}
                >
                  <div>
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${feat.iconBg}`}
                    >
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <h3 className="text-base font-extrabold text-[#0F172A] tracking-tight mb-1.5">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-[#64748B] font-medium leading-relaxed">
                      {feat.shortDesc}
                    </p>
                  </div>

                  <div className="flex justify-end mt-4">
                    {isSelected ? (
                      <span className="w-7 h-7 rounded-full bg-[#1668E8] text-white flex items-center justify-center shadow-sm">
                        <ArrowRight size={14} />
                      </span>
                    ) : (
                      <ChevronRight size={16} className="text-slate-400" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Feature Spotlight + Interactive ERP Preview */}
      <section className="bg-[#F4F7FB] py-6 sm:py-7">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Feature Narrative */}
            <div className="lg:col-span-5">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-100/80 text-[#1668E8] text-xs font-bold mb-4">
                핵심 기능 집중 보기
              </span>
              <h2 className="text-3xl sm:text-[34px] font-extrabold text-[#0F172A] tracking-tight mb-2">
                {activeFeature.title}
              </h2>
              <p className="text-base sm:text-lg font-bold text-[#1E293B] mb-3">
                {activeFeature.headline}
              </p>
              <p className="text-sm text-[#475569] font-medium leading-relaxed mb-6">
                {activeFeature.summary}
              </p>

              <ul className="space-y-3">
                {activeFeature.bullets.map((b, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm font-bold text-[#0F172A]">
                    <span className="w-5 h-5 rounded-full bg-[#E0F7F4] text-[#0D9488] flex items-center justify-center shrink-0">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Interactive ERP Window */}
            <div className="lg:col-span-7">
              <div className="w-full rounded-2xl bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)] border border-slate-200/90 overflow-hidden flex flex-col sm:flex-row">
                {/* Dark Navy Sidebar */}
                <div className="w-full sm:w-36 bg-[#111C33] text-slate-300 p-3.5 flex sm:flex-col justify-between shrink-0">
                  <div className="w-full">
                    <div className="mb-4 sm:mb-5">
                      <LinkerXLogo variant="dark" size="sm" />
                    </div>
                    <div className="flex sm:flex-col gap-1 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
                      {ERP_SIDEBAR_NAV.map((nav) => {
                        const NavIcon = nav.icon;
                        const active = nav.key === activeFeature.sidebarKey;
                        return (
                          <div
                            key={nav.key}
                            className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                              active ? 'bg-[#1668E8] text-white' : 'text-slate-400'
                            }`}
                          >
                            <NavIcon size={13} className="shrink-0" />
                            <span>{nav.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Main Workspace */}
                <div className="flex-1 bg-[#F8FAFC] p-4 sm:p-5 min-w-0">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                      {activeFeature.erpTitle}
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
                  <div className="flex items-center gap-4 border-b border-slate-200 mb-4 overflow-x-auto">
                    {activeFeature.subTabs.map((t, idx) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSelectedSubTab(idx)}
                        className={`pb-2 text-xs font-bold whitespace-nowrap border-b-2 transition-colors ${
                          selectedSubTab === idx
                            ? 'border-[#1668E8] text-[#1668E8]'
                            : 'border-transparent text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  {/* Filter + Search + Excel Download Toolbar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                    <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[200px]">
                      <select
                        value={warehouseFilter}
                        onChange={(e) => setWarehouseFilter(e.target.value)}
                        className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:border-[#1668E8]"
                      >
                        {activeFeature.warehouses.map((w, idx) => (
                          <option key={w} value={idx === 0 ? 'ALL' : w}>
                            {w}
                          </option>
                        ))}
                      </select>

                      <div className="relative flex-1 min-w-[140px]">
                        <Search
                          size={13}
                          className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          type="text"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          placeholder="상품명 또는 코드 검색"
                          className="w-full bg-white border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-700 outline-none focus:border-[#1668E8]"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleExportCsv}
                      className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <Download size={13} />
                      <span>엑셀 다운로드</span>
                    </button>
                  </div>

                  {exportNotice && (
                    <div className="mb-3 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold">
                      {exportNotice}
                    </div>
                  )}

                  {/* Data Table */}
                  <div className="bg-white rounded-xl border border-slate-200/80 overflow-x-auto shadow-xs">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50/80 border-b border-slate-200 text-[10.5px] font-bold text-slate-500">
                          {activeFeature.columns.map((col, idx) => (
                            <th
                              key={col}
                              className={`py-2.5 px-3 whitespace-nowrap ${
                                idx === activeFeature.columns.length - 1 ? 'text-center' : ''
                              }`}
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-[11px]">
                        {filteredRows.length > 0 ? (
                          filteredRows.map((row, idx) => {
                            const hasCol5 = activeFeature.columns.length === 6;
                            return (
                              <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                                <td className="py-2.5 px-3 font-mono text-[10.5px] text-slate-500 whitespace-nowrap">
                                  {row.col1}
                                </td>
                                <td className="py-2.5 px-3 font-bold text-[#0F172A] whitespace-nowrap">
                                  {row.col2}
                                </td>
                                <td className="py-2.5 px-3 text-slate-600 font-medium whitespace-nowrap">
                                  {row.col3}
                                </td>
                                <td className="py-2.5 px-3 font-bold text-[#0F172A] whitespace-nowrap">
                                  {row.col4}
                                </td>
                                {hasCol5 && (
                                  <td className="py-2.5 px-3 font-semibold text-slate-500 whitespace-nowrap">
                                    {row.col5}
                                  </td>
                                )}
                                <td className="py-2.5 px-3 text-center whitespace-nowrap">
                                  <span
                                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${pillToneClass(
                                      row.tone
                                    )}`}
                                  >
                                    {row.status}
                                  </span>
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr>
                            <td
                              colSpan={activeFeature.columns.length}
                              className="py-8 text-center text-xs text-slate-400 font-medium"
                            >
                              검색 조건에 일치하는 항목이 없습니다.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dark-Blue-Teal Bottom CTA Banner (Image 5) */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0F1E42] via-[#1346B8] to-[#0D9488] text-white">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 overflow-hidden">
          <div className="absolute -right-10 -top-12 h-60 w-60 rotate-45 bg-[#22D3EE]/15 rounded-3xl" />
          <div className="absolute right-28 -bottom-16 h-52 w-52 rotate-45 bg-white/10 rounded-3xl" />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 py-6 sm:py-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-snug mb-2">
              지금, Linker X로
              <br />
              더 효율적인 업무 환경을 시작하세요.
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/90 font-medium">
              우리 회사에 맞는 구축 방법과 운영 방안을 전문가와 상담해 드립니다.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center gap-2 bg-[#2DD4BF] hover:bg-[#14B8A6] text-[#0F172A] font-extrabold text-sm px-6 py-3.5 rounded-lg shadow-lg transition-all hover:-translate-y-0.5 shrink-0"
          >
            <Calendar size={16} />
            <span>맞춤 상담 신청하기</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;
