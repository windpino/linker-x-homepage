import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import {
  X,
  Send,
  Sparkles,
  RefreshCw,
  ChevronRight,
  Check,
  Clock,
  Phone,
  Headphones,
  GripVertical
} from 'lucide-react';

const POS_STORAGE_KEY = 'missring_bot_pos';
const VIEWPORT_MARGIN = 12;

const loadSavedPosition = () => {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(POS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.x === 'number' &&
      typeof parsed.y === 'number' &&
      Number.isFinite(parsed.x) &&
      Number.isFinite(parsed.y)
    ) {
      return { x: parsed.x, y: parsed.y };
    }
  } catch {
    // Ignore invalid storage entries
  }
  return null;
};

const clampToViewport = (x, y, width, height) => {
  if (typeof window === 'undefined') return { x, y };
  const maxX = Math.max(VIEWPORT_MARGIN, window.innerWidth - width - VIEWPORT_MARGIN);
  const maxY = Math.max(VIEWPORT_MARGIN, window.innerHeight - height - VIEWPORT_MARGIN);
  return {
    x: Math.min(Math.max(VIEWPORT_MARGIN, x), maxX),
    y: Math.min(Math.max(VIEWPORT_MARGIN, y), maxY)
  };
};

/**
 * Real-time Korea Standard Time (Asia/Seoul) business hours status calculator.
 * Active hours: Mon-Fri 09:00 ~ 17:00
 * Lunch break: Mon-Fri 12:00 ~ 13:30
 */
export const getMissRingStatus = (now = new Date()) => {
  if (typeof window !== 'undefined') {
    const preview = new URLSearchParams(window.location.search).get('botPreview');
    if (preview === 'online') {
      return {
        mode: 'online',
        label: '온라인',
        shortLabel: '온라인',
        headline: '실시간 상담 가능 (온라인)',
        subtext: '평일 오전 9시 ~ 오후 5시 · 점심시간 12:00 ~ 13:30'
      };
    }
    if (preview === 'lunch') {
      return {
        mode: 'lunch',
        label: '점심시간',
        shortLabel: '점심시간',
        headline: '점심시간 안내 (12:00 ~ 13:30)',
        subtext: '오후 1시 30분부터 실시간 상담이 재개됩니다.'
      };
    }
    if (preview === 'offline') {
      return {
        mode: 'offline',
        label: '오프라인',
        shortLabel: '업무종료',
        headline: '업무시간 외 (상담시간 09:00 ~ 17:00)',
        subtext: '상담 문의를 남겨주시면 영업일 오전 9시 이후 순차 답변드립니다.'
      };
    }
  }

  const kstFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  const parts = kstFormatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value || 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value || 0);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value || 0);

  const isWeekend = weekday === 'Sat' || weekday === 'Sun';
  const totalMinutes = hour * 60 + minute;

  const START_MIN = 9 * 60;       // 09:00
  const LUNCH_START = 12 * 60;    // 12:00
  const LUNCH_END = 13 * 60 + 30; // 13:30
  const END_MIN = 17 * 60;        // 17:00

  if (!isWeekend && totalMinutes >= LUNCH_START && totalMinutes < LUNCH_END) {
    return {
      mode: 'lunch',
      label: '점심시간',
      shortLabel: '점심시간',
      headline: '점심시간 안내 (12:00 ~ 13:30)',
      subtext: '오후 1시 30분부터 실시간 상담이 재개됩니다.'
    };
  }

  if (!isWeekend && totalMinutes >= START_MIN && totalMinutes < END_MIN) {
    return {
      mode: 'online',
      label: '온라인',
      shortLabel: '온라인',
      headline: '실시간 상담 가능 (온라인)',
      subtext: '평일 오전 9시 ~ 오후 5시 · 점심시간 12:00 ~ 13:30'
    };
  }

  return {
    mode: 'offline',
    label: '오프라인',
    shortLabel: '업무종료',
    headline: '업무시간 외 (상담시간 09:00 ~ 17:00)',
    subtext: '상담 문의를 남겨주시면 영업일 오전 9시 이후 순차 답변드립니다.'
  };
};

const QUICK_QUESTIONS = [
  { text: '주요 기능 안내', type: 'features' },
  { text: '도입 기간 및 절차', type: 'process' },
  { text: '상담 시간 및 전화번호', type: 'hours' }
];

const BOT_RESPONSES = {
  features: {
    answer:
      'Linker X는 생산·재고/물류·수주/판매·구매·품질(HACCP)·미수금 신호등까지 하나로 연결하는 B2B 통합 ERP입니다.\n\n특히 거래처 특별단가, 자동 재고, 원클릭 전표 생성까지 수작업 없이 자동 처리됩니다.',
    showAction: true,
    actionText: '1:1 도입 상담 신청하기',
    actionTopic: '미스링 챗봇 - 주요 기능 도입 상담'
  },
  process: {
    answer:
      '상담 → 제품 시연 → 도입 협의 → 초기 세팅 및 교육 순으로 진행되며, 표준 구성 기준 평균 1~2주 내 현장에 바로 적용하실 수 있습니다.',
    showAction: true,
    actionText: '데모 및 도입 일정 상담',
    actionTopic: '미스링 챗봇 - 도입 절차 및 일정 문의'
  },
  hours: {
    answer:
      '직원 실시간 상담 가능 시간은 평일 오전 9시 ~ 오후 5시입니다.\n• 점심시간: 오후 12:00 ~ 1:30\n• 대표 상담전화: 1588-2220\n\n업무시간 외에는 상담 문의를 남겨주시면 출근 후 가장 먼저 연락드립니다.',
    showAction: true,
    actionText: '상담 문의 남기기',
    actionTopic: '미스링 챗봇 - 상담 접수'
  },
  default: {
    answer:
      '문의해 주셔서 감사합니다! 담당 컨설턴트가 내용을 확인한 뒤 빠르게 안내해 드리겠습니다.\n(운영시간: 평일 09:00~17:00 · 점심 12:00~13:30 · 대표전화 1588-2220)',
    showAction: true,
    actionText: '1:1 상담 접수하기',
    actionTopic: '미스링 챗봇 직접 문의'
  }
};

const getInitialWelcomeMessage = (status) => {
  if (status.mode === 'online') {
    return {
      id: 'welcome',
      sender: 'bot',
      text: '안녕하세요! Linker X 상담 도우미 **미스링**입니다.\n\n현재 **온라인 상담 가능 시간(09:00~17:00)**입니다. ERP 도입, 기능 문의, 맞춤 제품 진단까지 무엇이든 편하게 물어보세요!',
      isWelcome: true
    };
  }
  if (status.mode === 'lunch') {
    return {
      id: 'welcome',
      sender: 'bot',
      text: '안녕하세요! Linker X 상담 도우미 **미스링**입니다.\n\n현재는 **점심시간(12:00 ~ 13:30)**으로 직원 연결이 잠시 쉬고 있습니다. 아래 빠른 질문이나 맞춤 진단을 확인하시거나 상담 문의를 남겨주시면 오후 1시 30분부터 순차 답변드릴게요.',
      isWelcome: true
    };
  }
  return {
    id: 'welcome',
    sender: 'bot',
    text: '안녕하세요! Linker X 상담 도우미 **미스링**입니다.\n\n현재는 직원 **업무시간 외**입니다.\n• 상담 운영시간: 평일 오전 9시 ~ 오후 5시\n• 점심시간: 12:00 ~ 13:30\n• 대표전화: 1588-2220\n\n상담 문의를 남겨주시면 다음 영업일 오전 9시에 빠르게 연락드리겠습니다.',
    isWelcome: true
  };
};

const LinkerXBot = ({ onOpenInquiry }) => {
  const [status, setStatus] = useState(() => getMissRingStatus());
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => [getInitialWelcomeMessage(getMissRingStatus())]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Diagnostic State Machine
  const [diagStep, setDiagStep] = useState(0); // 0: Idle, 1: Industry, 2: PainPoint, 3: Hardware, 4: Done
  const [diagAnswers, setDiagAnswers] = useState({
    industry: '',
    painPoint: '',
    hardware: ''
  });

  // Draggable Position State
  const [position, setPosition] = useState(loadSavedPosition);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef(null);
  const wasDraggedRef = useRef(false);
  const chatEndRef = useRef(null);

  // Clamp saved/current position inside viewport when toggling open/close or resizing window
  const clampCurrentContainer = useCallback(() => {
    setPosition((prev) => {
      if (!prev || !containerRef.current) return prev;
      const rect = containerRef.current.getBoundingClientRect();
      const clamped = clampToViewport(prev.x, prev.y, rect.width, rect.height);
      if (clamped.x === prev.x && clamped.y === prev.y) return prev;
      try {
        window.localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(clamped));
      } catch {
        // Ignore storage write failures
      }
      return clamped;
    });
  }, []);

  useLayoutEffect(() => {
    clampCurrentContainer();
  }, [isOpen, clampCurrentContainer]);

  useEffect(() => {
    window.addEventListener('resize', clampCurrentContainer);
    return () => window.removeEventListener('resize', clampCurrentContainer);
  }, [clampCurrentContainer]);

  const handleDragStart = (e, allowButtonTarget = false) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (!allowButtonTarget && e.target.closest('button')) return;
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const originX = rect.left;
    const originY = rect.top;
    const width = rect.width;
    const height = rect.height;

    let moved = false;
    let latestPos = { x: originX, y: originY };

    const handlePointerMove = (moveEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      if (!moved && Math.hypot(dx, dy) >= 6) {
        moved = true;
        setIsDragging(true);
      }
      if (moved) {
        latestPos = clampToViewport(originX + dx, originY + dy, width, height);
        setPosition(latestPos);
      }
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      setIsDragging(false);

      if (moved) {
        wasDraggedRef.current = true;
        setTimeout(() => {
          wasDraggedRef.current = false;
        }, 80);
        try {
          window.localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(latestPos));
        } catch {
          // Ignore storage write failures
        }
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
  };

  // Refresh business hours status every 30 seconds
  useEffect(() => {
    const syncStatus = () => setStatus(getMissRingStatus());
    syncStatus();
    const timer = setInterval(syncStatus, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const handleSendMessage = (text, type = null) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { sender: 'user', text }]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const responseKey = type || 'default';
      const botReply = BOT_RESPONSES[responseKey] || BOT_RESPONSES.default;

      let prefix = '';
      if (!type && status.mode === 'lunch') {
        prefix = '현재 점심시간(12:00~13:30) 중입니다. 오후 1시 30분 이후 순차 답변드리겠습니다.\n\n';
      } else if (!type && status.mode === 'offline') {
        prefix = '현재 업무시간(09:00~17:00) 외입니다. 문의를 남겨주시면 영업일 오전 9시 이후 답변드리겠습니다.\n\n';
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: prefix + botReply.answer,
          action: botReply.showAction
            ? {
                text: botReply.actionText,
                topic: `${botReply.actionTopic}: ${text}`
              }
            : null
        }
      ]);
    }, 550);
  };

  const handleQuickQuestion = (q) => {
    handleSendMessage(q.text, q.type);
  };

  const startDiagnosis = () => {
    setDiagStep(1);
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: '3초 만에 우리 회사 맞춤 ERP 진단하기' },
      {
        sender: 'bot',
        text: '좋습니다! 3가지 질문으로 가장 알맞은 Linker X 구성을 찾아드릴게요.\n\n1) 어떤 업종을 운영 중이신가요?',
        isDiagnosticOptions: true,
        options: [
          { text: '식품 제조·가공 공장', val: '식품 제조/가공', type: 'industry' },
          { text: 'B2B 식자재·도소매 유통', val: 'B2B 도소매/유통', type: 'industry' },
          { text: '프랜차이즈 본사·직영 매장', val: '프랜차이즈/매장', type: 'industry' },
          { text: '기타 제조·유통 업종', val: '기타 업종', type: 'industry' }
        ]
      }
    ]);
  };

  const handleSelectOption = (opt) => {
    setMessages((prev) => [...prev, { sender: 'user', text: opt.text }]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const nextAnswers = { ...diagAnswers, [opt.type]: opt.val };
      setDiagAnswers(nextAnswers);

      if (diagStep === 1) {
        setDiagStep(2);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: '2) 현재 업무에서 가장 개선하고 싶은 부분은 무엇인가요?',
            isDiagnosticOptions: true,
            options: [
              { text: '실시간 재고 오차·유통기한 관리', val: '재고/유통기한 관리', type: 'painPoint' },
              { text: '주문·상차·배송·전표 수작업 제거', val: '주문-전표 자동화', type: 'painPoint' },
              { text: '거래처별 특별단가·미수금 관리', val: '단가/미수금 관리', type: 'painPoint' },
              { text: '생산 BOM·품질(HACCP) 이력 추적', val: '생산/품질 관리', type: 'painPoint' }
            ]
          }
        ]);
      } else if (diagStep === 2) {
        setDiagStep(3);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: '3) 현장 바코드·라벨 장비 연동도 함께 필요하신가요?',
            isDiagnosticOptions: true,
            options: [
              { text: 'ERP 소프트웨어만 도입', val: 'ERP 단독', type: 'hardware' },
              { text: '바코드 스캐너·POS·라벨 프린터 포함', val: '하드웨어 포함', type: 'hardware' },
              { text: '전산용지·라벨 소모품도 함께 필요', val: '전산용지 패키지', type: 'hardware' }
            ]
          }
        ]);
      } else if (diagStep === 3) {
        setDiagStep(4);
        const recommendation = evaluateRecommendation(nextAnswers);
        setMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: `진단이 완료되었습니다!\n\n추천 구성: [${recommendation.title}]\n\n${recommendation.reason}`,
            isResult: true,
            resultData: recommendation
          }
        ]);
      }
    }, 550);
  };

  const evaluateRecommendation = (answers) => {
    const { industry, painPoint, hardware } = answers;
    if (hardware === '하드웨어 포함') {
      return {
        title: 'Linker X 통합 ERP + 바코드/라벨 연동 패키지',
        reason: `${industry} 환경의 ${painPoint} 과제를 위해 바코드 스캐너와 ERP가 실시간 연동되는 현장 올인원 구성을 추천합니다.`,
        topic: `미스링 진단 - ${industry} / ${painPoint} / 하드웨어 연동 패키지`
      };
    }
    if (hardware === '전산용지 패키지') {
      return {
        title: 'Linker X 통합 ERP + 전용 전산용지/라벨 패키지',
        reason: `${industry} 출고·배송 현장에 맞춘 명세표 및 물류 라벨 소모품까지 일괄 지원하는 구성을 추천합니다.`,
        topic: `미스링 진단 - ${industry} / ${painPoint} / 전산용지 패키지`
      };
    }
    return {
      title: 'Linker X 클라우드 통합 ERP 표준·맞춤형 플랜',
      reason: `${industry} 환경에서 ${painPoint} 효율을 극대화할 수 있도록 주문부터 재고·전표까지 원클릭으로 연결되는 ERP 구성을 추천합니다.`,
      topic: `미스링 진단 - ${industry} / ${painPoint} / ERP 도입 문의`
    };
  };

  const resetDiagnosis = () => {
    setDiagStep(0);
    setDiagAnswers({ industry: '', painPoint: '', hardware: '' });
    setMessages([getInitialWelcomeMessage(status)]);
  };

  const isOnline = status.mode === 'online';
  const isLunch = status.mode === 'lunch';

  return (
    <div
      ref={containerRef}
      className={`fixed z-50 font-sans ${position ? '' : 'bottom-6 right-6'} ${
        isDragging ? 'select-none' : ''
      }`}
      style={position ? { left: `${position.x}px`, top: `${position.y}px` } : undefined}
    >
      {/* Floating Miss Ring Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onPointerDown={(e) => handleDragStart(e, true)}
          onClick={() => {
            if (wasDraggedRef.current) {
              wasDraggedRef.current = false;
              return;
            }
            setIsOpen(true);
          }}
          title="드래그하여 위치 이동 / 클릭하여 상담 열기"
          aria-label="미스링 상담 챗봇 열기 (드래그하여 이동 가능)"
          className={`group flex items-center gap-2.5 bg-white hover:bg-[#F8FAFF] border border-slate-200/90 rounded-full pl-2 pr-4 py-2 shadow-[0_14px_34px_rgba(15,23,42,0.16)] hover:shadow-[0_18px_42px_rgba(22,104,232,0.25)] touch-none ${
            isDragging
              ? 'cursor-grabbing scale-[1.02] transition-none'
              : 'cursor-grab transition-all duration-200 hover:-translate-y-0.5'
          }`}
        >
          <GripVertical size={14} className="text-slate-300 group-hover:text-slate-400 shrink-0 -mr-1" />
          {/* Gradient Avatar */}
          <div className="relative w-11 h-11 rounded-full bg-gradient-to-tr from-[#1351D8] via-[#1668E8] to-[#0EA5E9] text-white flex items-center justify-center shadow-sm shrink-0">
            <Headphones size={20} />
            {isOnline && (
              <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white" />
              </span>
            )}
            {isLunch && (
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-white" />
            )}
            {status.mode === 'offline' && (
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-slate-400 border-2 border-white" />
            )}
          </div>

          {/* Label + Graphical Status Pill */}
          <div className="text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-extrabold text-[#0F172A] tracking-tight">미스링</span>
              {isOnline ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-extrabold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>온라인</span>
                </span>
              ) : isLunch ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10.5px] font-extrabold">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>점심시간</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-[10.5px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  <span>오프라인</span>
                </span>
              )}
            </div>
            <div className="text-[10.5px] text-slate-500 font-medium mt-0.5">
              {isOnline ? '실시간 상담 가능 · 09:00~17:00' : isLunch ? '점심 12:00~13:30 · 문의 접수' : '운영 09:00~17:00 · 문의 남기기'}
            </div>
          </div>
        </button>
      )}

      {/* Miss Ring Chat Box */}
      {isOpen && (
        <div className="w-[350px] sm:w-[385px] h-[585px] bg-white border border-slate-200 rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.24)] flex flex-col overflow-hidden">
          {/* Header (Draggable) */}
          <div
            onPointerDown={(e) => handleDragStart(e, false)}
            title="상단 바를 드래그하여 창 위치를 옮길 수 있습니다"
            className={`bg-gradient-to-r from-[#1351D8] via-[#1668E8] to-[#0EA5E9] p-4 text-white flex items-center justify-between shrink-0 select-none touch-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <GripVertical size={15} className="text-white/55 shrink-0 -ml-1" />
              <div className="relative w-10 h-10 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                <Headphones size={20} />
                {isOnline && (
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-85" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 border-2 border-[#1668E8]" />
                  </span>
                )}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-extrabold tracking-tight">미스링</h4>
                  {isOnline ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-400 text-[#052E16] text-[10px] font-black shadow-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#052E16] animate-pulse" />
                      <span>온라인</span>
                    </span>
                  ) : isLunch ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-300 text-amber-950 text-[10px] font-black">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-900" />
                      <span>점심시간</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                      <span>업무종료</span>
                    </span>
                  )}
                </div>
                <p className="text-[10.5px] text-blue-100 font-medium mt-0.5">
                  {status.headline}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="미스링 챗봇 닫기"
              className="text-white/80 hover:text-white p-1.5 rounded-lg hover:bg-white/15 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Business Hours & Hotline Banner */}
          <div className="bg-[#F4F7FB] border-b border-slate-200/80 px-4 py-2.5 text-[11px] text-slate-600 flex flex-col gap-1 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A]">
                <Clock size={12} className="text-[#1668E8]" />
                <span>직원 상담: 오전 9시 ~ 오후 5시</span>
              </span>
              <span className="inline-flex items-center gap-1 font-extrabold text-[#1668E8]">
                <Phone size={11} />
                <span>1588-2220</span>
              </span>
            </div>
            <div className="text-[10.5px] text-slate-500 font-medium pl-4">
              점심시간 안내: 12:00 ~ 13:30 (주말·공휴일 휴무)
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F8FAFC]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#1668E8] to-[#0EA5E9] text-white flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5">
                    링
                  </div>
                )}

                <div className="flex flex-col gap-2 max-w-[82%]">
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-[#1668E8] text-white font-semibold rounded-tr-xs'
                        : 'bg-white border border-slate-200/80 text-[#0F172A] font-medium rounded-tl-xs'
                    }`}
                  >
                    {msg.text.replace(/\*\*/g, '')}
                  </div>

                  {msg.isWelcome && diagStep === 0 && (
                    <button
                      type="button"
                      onClick={startDiagnosis}
                      className="w-full bg-gradient-to-r from-[#1668E8] to-[#0EA5E9] hover:from-[#1255C4] hover:to-[#0284C7] text-white text-xs font-bold py-2.5 px-3.5 rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all"
                    >
                      <Sparkles size={13} />
                      <span>3초 만에 맞춤 ERP 진단하기</span>
                      <ChevronRight size={13} />
                    </button>
                  )}

                  {msg.isDiagnosticOptions && (
                    <div className="flex flex-col gap-1.5">
                      {msg.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleSelectOption(opt)}
                          className="w-full bg-white hover:bg-blue-50 border border-slate-200 hover:border-[#1668E8] text-[#0F172A] text-[11.5px] font-bold py-2 px-3 rounded-xl text-left transition-colors flex items-center justify-between"
                        >
                          <span>{opt.text}</span>
                          <ChevronRight size={13} className="text-slate-400" />
                        </button>
                      ))}
                    </div>
                  )}

                  {msg.isResult && (
                    <div className="flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenInquiry?.(msg.resultData.topic)}
                        className="w-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold py-2.5 px-3.5 rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                      >
                        <Check size={13} />
                        <span>추천 구성 상담 신청하기</span>
                      </button>
                      <button
                        type="button"
                        onClick={resetDiagnosis}
                        className="w-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 text-[11px] font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <RefreshCw size={11} />
                        <span>처음부터 다시 진단하기</span>
                      </button>
                    </div>
                  )}

                  {msg.action && !msg.isResult && (
                    <button
                      type="button"
                      onClick={() => onOpenInquiry?.(msg.action.topic)}
                      className="bg-[#1668E8] hover:bg-[#1255C4] text-white text-[11.5px] font-bold py-2 px-3.5 rounded-xl shadow-xs transition-colors text-center"
                    >
                      {msg.action.text}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 justify-start">
                <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#1668E8] to-[#0EA5E9] text-white flex items-center justify-center text-[10px] font-black shrink-0">
                  링
                </div>
                <div className="bg-white border border-slate-200/80 rounded-2xl rounded-tl-xs px-3.5 py-2.5 flex items-center gap-1 shadow-xs">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-200" />
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick Questions Strip */}
          <div className="px-3.5 py-2 bg-white border-t border-slate-100 flex flex-wrap gap-1.5 shrink-0">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q.type}
                type="button"
                onClick={() => handleQuickQuestion(q)}
                className="bg-[#F4F7FB] hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-[10.5px] font-bold text-slate-600 hover:text-[#1668E8] px-2.5 py-1 rounded-full transition-colors"
              >
                {q.text}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="p-3 bg-white border-t border-slate-200/80 flex gap-2 items-center shrink-0"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                isOnline
                  ? '미스링에게 궁금한 점을 입력하세요...'
                  : '문의 내용을 남기시면 업무시간에 답변드립니다...'
              }
              className="flex-1 bg-[#F8FAFC] border border-slate-200 focus:border-[#1668E8] focus:bg-white rounded-xl px-3.5 py-2 text-xs text-[#0F172A] placeholder-slate-400 outline-none transition-all"
            />
            <button
              type="submit"
              aria-label="메시지 전송"
              className="bg-[#1668E8] hover:bg-[#1255C4] text-white p-2.5 rounded-xl shadow-xs transition-colors"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default LinkerXBot;
