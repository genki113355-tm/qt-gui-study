import React from 'react';
import { QT_CHAPTERS } from '../../data/chapters';
import { Rocket, Award, ArrowRight, Terminal } from 'lucide-react';
import { NewsletterSection } from '../common/NewsletterSection';

function renderChapterMiniGraphic(id: number): React.ReactNode {
  const wrapGrid = (accent: string, inner: React.ReactNode) => (
    <svg viewBox="0 0 360 168" preserveAspectRatio="xMidYMid meet" className="w-full h-full" aria-hidden="true">
      <defs>
        <pattern id={`grid-${id}`} width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(148,163,184,0.08)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="360" height="168" fill="#060c18" />
      <rect width="360" height="168" fill={`url(#grid-${id})`} />
      <line x1="0" y1="2" x2="360" y2="2" stroke={accent} strokeWidth="3" strokeOpacity="0.85" />
      {inner}
    </svg>
  );

  switch (id) {
    case 0:
      return wrapGrid(
        '#34d399',
        <>
          <text x="16" y="28" fill="#94a3b8" fontSize="11.5" fontFamily="monospace" fontWeight="bold">ENV SETUP // CMAKE + NINJA + WSLG</text>
          <rect x="14" y="44" width="98" height="72" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
          <text x="63" y="74" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontFamily="monospace" fontWeight="bold">CMake</text>
          <text x="63" y="96" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">Ninja / g++</text>
          <path d="M116 80 L134 80" stroke="#38bdf8" strokeWidth="2.5" />
          <polygon points="130,75 138,80 130,85" fill="#38bdf8" />
          <rect x="140" y="44" width="102" height="72" rx="8" fill="#0f172a" stroke="#0284c7" strokeWidth="1.8" />
          <text x="191" y="74" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontFamily="monospace" fontWeight="bold">Qt 6.4+</text>
          <text x="191" y="96" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="monospace">C++17 / QML</text>
          <path d="M246 80 L264 80" stroke="#34d399" strokeWidth="2.5" />
          <polygon points="260,75 268,80 260,85" fill="#34d399" />
          <rect x="270" y="44" width="76" height="72" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
          <text x="308" y="74" textAnchor="middle" fill="#ecfdf5" fontSize="13" fontFamily="monospace" fontWeight="bold">WSLg</text>
          <text x="308" y="96" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontFamily="monospace" fontWeight="bold">Build ✔</text>
          <text x="16" y="146" fill="#6ee7b7" fontSize="11" fontFamily="monospace">$ cmake -G Ninja -B build &amp;&amp; cmake --build build</text>
        </>,
      );
    case 1:
      return wrapGrid(
        '#38bdf8',
        <>
          <text x="16" y="28" fill="#7dd3fc" fontSize="11.5" fontFamily="monospace" fontWeight="bold">INDUSTRIAL HMI // REALTIME NATIVE 60FPS</text>
          <rect x="14" y="42" width="134" height="104" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
          <path d="M58.4 114.6 A32 32 0 1 1 103.6 114.6" fill="none" stroke="#1e293b" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M58.4 114.6 A32 32 0 1 1 107.2 73.6" fill="none" stroke="#22d3ee" strokeWidth="7.5" strokeLinecap="round" />
          <circle cx="81" cy="92" r="3.5" fill="#22d3ee" />
          <line x1="81" y1="92" x2="103" y2="76.5" stroke="#f8fafc" strokeWidth="2.5" strokeLinecap="round" />
          <text x="81" y="134" textAnchor="middle" fill="#e0f2fe" fontSize="13" fontFamily="monospace" fontWeight="bold">60 FPS</text>
          <rect x="160" y="42" width="186" height="48" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <text x="172" y="63" fill="#fbbf24" fontSize="11.5" fontFamily="sans-serif" fontWeight="bold">車載メータ・FA・医療計器</text>
          <text x="172" y="81" fill="#cbd5e1" fontSize="10.5" fontFamily="sans-serif">フリーズ厳禁のネイティブUI</text>
          <rect x="160" y="98" width="186" height="48" rx="8" fill="#082f49" stroke="#0284c7" strokeWidth="1.5" />
          <text x="172" y="119" fill="#7dd3fc" fontSize="11.5" fontFamily="sans-serif" fontWeight="bold">C++ GPU 直描画 + QML</text>
          <text x="172" y="137" fill="#a5f3fc" fontSize="10.5" fontFamily="sans-serif">組込みLinuxからPCまで共通</text>
        </>,
      );
    case 2:
      return wrapGrid(
        '#22d3ee',
        <>
          <rect x="16" y="18" width="328" height="132" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
          <rect x="16" y="18" width="328" height="30" rx="10" fill="#1e293b" />
          <circle cx="34" cy="33" r="4.5" fill="#fb7185" /><circle cx="49" cy="33" r="4.5" fill="#fbbf24" /><circle cx="64" cy="33" r="4.5" fill="#34d399" />
          <text x="82" y="37" fill="#7dd3fc" fontSize="12" fontFamily="monospace" fontWeight="bold">ApplicationWindow (QML)</text>
          <rect x="26" y="58" width="76" height="82" rx="6" fill="#082f49" stroke="#0284c7" />
          <text x="64" y="84" textAnchor="middle" fill="#bae6fd" fontSize="11.5" fontFamily="monospace" fontWeight="bold">NavRail</text>
          <rect x="34" y="96" width="60" height="10" rx="3" fill="#0284c7" />
          <rect x="34" y="114" width="60" height="10" rx="3" fill="#1e293b" />
          <rect x="112" y="58" width="106" height="82" rx="6" fill="#020617" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="165" y="90" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontFamily="monospace" fontWeight="bold">GridLayout</text>
          <text x="165" y="112" textAnchor="middle" fill="#34d399" fontSize="11.5" fontFamily="monospace">Sensor Card</text>
          <rect x="228" y="58" width="106" height="82" rx="6" fill="#020617" stroke="#34d399" strokeWidth="1.5" />
          <text x="281" y="90" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontFamily="monospace" fontWeight="bold">StackView</text>
          <text x="281" y="112" textAnchor="middle" fill="#94a3b8" fontSize="11.5" fontFamily="monospace">Page Switch</text>
        </>,
      );
    case 3:
      return wrapGrid(
        '#34d399',
        <>
          <text x="16" y="28" fill="#6ee7b7" fontSize="11.5" fontFamily="monospace" fontWeight="bold">TYPE-SAFE EVENT DISPATCH // SIGNAL &amp; SLOT</text>
          <rect x="16" y="44" width="112" height="76" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="72" y="76" textAnchor="middle" fill="#7dd3fc" fontSize="13.5" fontFamily="monospace" fontWeight="bold">Sender</text>
          <text x="72" y="100" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">emit changed()</text>
          <path d="M134 72 L218 72" stroke="#34d399" strokeWidth="3" />
          <polygon points="214,66 226,72 214,78" fill="#34d399" />
          <text x="180" y="60" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontFamily="monospace" fontWeight="bold">SIGNAL ──▶</text>
          <path d="M224 96 L138 96" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 3" />
          <text x="180" y="114" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontFamily="sans-serif">疎結合接続</text>
          <rect x="232" y="44" width="112" height="76" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.8" />
          <text x="288" y="76" textAnchor="middle" fill="#6ee7b7" fontSize="13.5" fontFamily="monospace" fontWeight="bold">Receiver</text>
          <text x="288" y="100" textAnchor="middle" fill="#94a3b8" fontSize="10.5" fontFamily="monospace">onUpdate()</text>
          <text x="16" y="148" fill="#cbd5e1" fontSize="11" fontFamily="monospace">QObject::connect(src, &amp;A::sig, dst, &amp;B::slot)</text>
        </>,
      );
    case 4:
      return wrapGrid(
        '#38bdf8',
        <>
          <text x="16" y="28" fill="#7dd3fc" fontSize="11.5" fontFamily="monospace" fontWeight="bold">ARCHITECTURE // MVC / MVVM SEPARATION</text>
          <rect x="16" y="42" width="136" height="92" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.8" />
          <text x="84" y="68" textAnchor="middle" fill="#7dd3fc" fontSize="13.5" fontFamily="monospace" fontWeight="bold">C++ Backend</text>
          <text x="84" y="92" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontFamily="monospace">Q_PROPERTY</text>
          <text x="84" y="114" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">Q_INVOKABLE</text>
          <path d="M156 72 L202 72" stroke="#34d399" strokeWidth="2.5" />
          <polygon points="198,67 206,72 198,77" fill="#34d399" />
          <path d="M204 102 L158 102" stroke="#fbbf24" strokeWidth="2.5" />
          <polygon points="162,97 154,102 162,107" fill="#fbbf24" />
          <text x="180" y="62" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontFamily="monospace">Bind</text>
          <text x="180" y="122" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontFamily="monospace">Cmd</text>
          <rect x="208" y="42" width="136" height="92" rx="9" fill="#0f172a" stroke="#34d399" strokeWidth="1.8" />
          <text x="276" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="13.5" fontFamily="monospace" fontWeight="bold">QML View</text>
          <text x="276" y="92" textAnchor="middle" fill="#ecfdf5" fontSize="11.5" fontFamily="monospace">UI 描画専念</text>
          <text x="276" y="114" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">ロジック混在ゼロ</text>
        </>,
      );
    case 5:
      return wrapGrid(
        '#34d399',
        <>
          <text x="16" y="28" fill="#6ee7b7" fontSize="11.5" fontFamily="monospace" fontWeight="bold">MULTITHREAD // WORKER THREAD TO GUI</text>
          <rect x="16" y="42" width="128" height="84" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.8" />
          <text x="80" y="68" textAnchor="middle" fill="#c7d2fe" fontSize="13" fontFamily="monospace" fontWeight="bold">Worker QThread</text>
          <text x="80" y="90" textAnchor="middle" fill="#e0e7ff" fontSize="11.5" fontFamily="monospace">重い数値計算/IO</text>
          <text x="80" y="110" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontFamily="monospace">moveToThread()</text>
          <path d="M148 84 L208 84" stroke="#34d399" strokeWidth="2.8" />
          <polygon points="204,78 214,84 204,90" fill="#34d399" />
          <text x="181" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontFamily="monospace">Queued</text>
          <rect x="216" y="42" width="128" height="84" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
          <text x="280" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontFamily="monospace" fontWeight="bold">GUI Main Thread</text>
          <text x="280" y="90" textAnchor="middle" fill="#ecfdf5" fontSize="11.5" fontFamily="monospace">60fps UI 更新</text>
          <text x="280" y="110" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontFamily="monospace">フリーズ完全ゼロ</text>
          <text x="16" y="143" fill="#fde68a" fontSize="11" fontFamily="monospace">✓ スレッド間の直接UI操作禁止 → Signal で安全転送</text>
        </>,
      );
    case 6:
      return wrapGrid(
        '#22d3ee',
        <>
          <defs>
            <clipPath id="wave-clip-6">
              <rect x="20" y="42" width="320" height="78" rx="4" />
            </clipPath>
          </defs>
          <text x="16" y="28" fill="#7dd3fc" fontSize="11.5" fontFamily="monospace" fontWeight="bold">REALTIME WAVEFORM // Qt Graphs / QCustomPlot</text>
          <rect x="16" y="38" width="328" height="86" rx="8" fill="#020617" stroke="#0284c7" strokeWidth="1.6" />
          <line x1="24" y1="81" x2="336" y2="81" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
          <g clipPath="url(#wave-clip-6)">
            <path d="M24 81 C40 50 56 50 72 81 C88 112 104 112 120 81 C136 52 152 52 168 81 C184 110 200 110 216 81 C232 54 248 54 264 81 C280 108 296 108 312 81 C320 66 328 66 336 78" fill="none" stroke="#22d3ee" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M24 86 C46 66 68 66 90 86 C112 106 134 106 156 86 C178 68 200 68 222 86 C244 104 266 104 288 86 C304 74 320 74 336 84" fill="none" stroke="#34d399" strokeWidth="2" strokeOpacity="0.85" strokeLinecap="round" />
          </g>
          <text x="26" y="142" fill="#34d399" fontSize="12" fontFamily="monospace" fontWeight="bold">● 60fps / 0ms Frame Drop</text>
          <text x="228" y="142" fill="#7dd3fc" fontSize="11.5" fontFamily="monospace">RingBuffer 描画</text>
        </>,
      );
    case 7:
      return wrapGrid(
        '#38bdf8',
        <>
          <text x="16" y="28" fill="#7dd3fc" fontSize="11.5" fontFamily="monospace" fontWeight="bold">ASYNC SOCKET // QUdpSocket + EVENT LOOP</text>
          <rect x="16" y="44" width="96" height="72" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
          <text x="64" y="74" textAnchor="middle" fill="#e2e8f0" fontSize="12.5" fontFamily="monospace" fontWeight="bold">外部センサー</text>
          <text x="64" y="96" textAnchor="middle" fill="#fbbf24" fontSize="11" fontFamily="monospace">UDP Datagram</text>
          <line x1="116" y1="80" x2="176" y2="80" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="5 3" />
          <circle cx="146" cy="80" r="6" fill="#22d3ee" />
          <rect x="180" y="44" width="164" height="72" rx="8" fill="#0f172a" stroke="#0284c7" strokeWidth="1.8" />
          <text x="262" y="72" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontFamily="monospace" fontWeight="bold">QUdpSocket</text>
          <text x="262" y="94" textAnchor="middle" fill="#34d399" fontSize="11.5" fontFamily="monospace">readyRead() 非同期発火</text>
          <text x="16" y="138" fill="#bae6fd" fontSize="11.5" fontFamily="monospace">sleep / ブロッキング待機なしで即バイナリ解析</text>
        </>,
      );
    case 8:
      return wrapGrid(
        '#fbbf24',
        <>
          <text x="16" y="28" fill="#fde68a" fontSize="11.5" fontFamily="monospace" fontWeight="bold">MEMORY SAFETY // QObject TREE + SMART PTR</text>
          <rect x="112" y="38" width="136" height="34" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8" />
          <text x="180" y="60" textAnchor="middle" fill="#fde68a" fontSize="12.5" fontFamily="monospace" fontWeight="bold">Parent QObject</text>
          <line x1="180" y1="72" x2="96" y2="94" stroke="#38bdf8" strokeWidth="2" />
          <line x1="180" y1="72" x2="264" y2="94" stroke="#34d399" strokeWidth="2" />
          <rect x="16" y="94" width="156" height="40" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
          <text x="94" y="119" textAnchor="middle" fill="#7dd3fc" fontSize="11.5" fontFamily="sans-serif" fontWeight="bold">親削除で子も自動解放</text>
          <rect x="188" y="94" width="156" height="40" rx="6" fill="#0f172a" stroke="#34d399" strokeWidth="1.5" />
          <text x="266" y="119" textAnchor="middle" fill="#6ee7b7" fontSize="11.5" fontFamily="monospace" fontWeight="bold">QSharedPointer 等</text>
          <text x="180" y="152" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontFamily="sans-serif">✓ 大容量データもリーク・二重解放ゼロ</text>
        </>,
      );
    case 9:
      return wrapGrid(
        '#34d399',
        <>
          <text x="16" y="28" fill="#6ee7b7" fontSize="11.5" fontFamily="monospace" fontWeight="bold">AUTOMATED QA // Qt Test + QSignalSpy</text>
          <rect x="16" y="42" width="158" height="86" rx="8" fill="#0f172a" stroke="#34d399" strokeWidth="1.8" />
          <text x="95" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontFamily="monospace" fontWeight="bold">QTest + Spy</text>
          <text x="95" y="90" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontFamily="monospace">QCOMPARE / click()</text>
          <text x="95" y="114" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="sans-serif">UIクリック自動検証</text>
          <path d="M178 85 L202 85" stroke="#34d399" strokeWidth="2.5" />
          <polygon points="198,80 206,85 198,90" fill="#34d399" />
          <rect x="208" y="42" width="136" height="86" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
          <text x="276" y="76" textAnchor="middle" fill="#ecfdf5" fontSize="14" fontFamily="monospace" fontWeight="bold">PASS 100%</text>
          <text x="276" y="102" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontFamily="monospace">ctest --output</text>
          <text x="16" y="150" fill="#cbd5e1" fontSize="11" fontFamily="sans-serif">回帰バグをロジック単体＋GUI操作で自動防止</text>
        </>,
      );
    case 10:
      return wrapGrid(
        '#fb7185',
        <>
          <text x="16" y="28" fill="#fda4af" fontSize="11.5" fontFamily="monospace" fontWeight="bold">LINUX PROFILING // perf + FLAMEGRAPH</text>
          <rect x="16" y="42" width="328" height="80" rx="8" fill="#0f172a" stroke="#fb7185" strokeWidth="1.6" />
          <rect x="28" y="94" width="304" height="18" rx="3" fill="#0284c7" />
          <rect x="28" y="72" width="196" height="18" rx="3" fill="#f59e0b" />
          <rect x="230" y="72" width="102" height="18" rx="3" fill="#334155" />
          <rect x="44" y="50" width="138" height="18" rx="3" fill="#e11d48" />
          <text x="113" y="63" textAnchor="middle" fill="#fff1f2" fontSize="10.5" fontFamily="monospace" fontWeight="bold">Hotspot: paint() 62%</text>
          <text x="16" y="142" fill="#fda4af" fontSize="11.5" fontFamily="monospace">perf record → 描画ボトルネック＆メモリ消費を特定</text>
        </>,
      );
    case 11:
      return wrapGrid(
        '#38bdf8',
        <>
          <text x="16" y="28" fill="#7dd3fc" fontSize="11.5" fontFamily="monospace" fontWeight="bold">PACKAGING // linuxdeployqt + AppImage</text>
          <rect x="16" y="44" width="136" height="72" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />
          <text x="84" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="12.5" fontFamily="monospace" fontWeight="bold">bin + *.so</text>
          <text x="84" y="94" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">libQt6Core / QML</text>
          <path d="M156 80 L206 80" stroke="#34d399" strokeWidth="2.8" />
          <polygon points="202,74 212,80 202,86" fill="#34d399" />
          <rect x="214" y="44" width="130" height="72" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
          <text x="279" y="72" textAnchor="middle" fill="#6ee7b7" fontSize="13.5" fontFamily="monospace" fontWeight="bold">.AppImage</text>
          <text x="279" y="94" textAnchor="middle" fill="#ecfdf5" fontSize="11.5" fontFamily="monospace">別PCでも1クリック起動</text>
          <text x="16" y="138" fill="#bae6fd" fontSize="11.5" fontFamily="monospace">環境依存ゼロのポータブル配布パッケージを生成</text>
        </>,
      );
    default:
      return wrapGrid(
        '#22d3ee',
        <>
          <text x="16" y="28" fill="#7dd3fc" fontSize="11.5" fontFamily="monospace" fontWeight="bold">FINAL CAPSTONE // INTEGRATED COCKPIT</text>
          <rect x="16" y="40" width="328" height="86" rx="10" fill="#020617" stroke="#22d3ee" strokeWidth="1.8" />
          <path d="M26 83 C42 54 58 54 74 83 C90 112 106 112 122 83 C138 56 154 56 170 83 C186 110 202 110 218 83 C234 58 250 58 266 80" fill="none" stroke="#22d3ee" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="274" y="50" width="60" height="28" rx="5" fill="#064e3b" stroke="#34d399" />
          <text x="304" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontFamily="monospace" fontWeight="bold">60 FPS</text>
          <rect x="274" y="86" width="60" height="28" rx="5" fill="#450a0a" stroke="#fb7185" />
          <text x="304" y="104" textAnchor="middle" fill="#fda4af" fontSize="11" fontFamily="monospace" fontWeight="bold">ALARM</text>
          <text x="16" y="143" fill="#6ee7b7" fontSize="11.5" fontFamily="monospace">QQuickPaintedItem + QUdpSocket + 警報連動</text>
        </>,
      );
  }
}

interface TopPageViewProps {
  onSelectChapter: (slug: string) => void;
  completedChapters: number[];
  onOpenPlaygroundModal?: () => void;
  onOpenMilestoneModal?: () => void;
}

export const TopPageView: React.FC<TopPageViewProps> = ({
  onSelectChapter,
  completedChapters,
  onOpenPlaygroundModal,
  onOpenMilestoneModal,
}) => {
  return (
    <div className="w-full max-w-[90rem] mx-auto py-3 sm:py-6 px-3 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 min-w-0">
      
      {/* ヒーローセクション */}
      <section className="relative rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/90 p-5 sm:p-7 lg:p-8 shadow-sm overflow-hidden flex flex-col lg:flex-row gap-6 lg:gap-8 items-stretch lg:items-center transition-colors">
        <div className="absolute top-0 right-0 w-[32rem] h-[32rem] bg-sky-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* 左側: 価値提案ファーストのH1＋CTA＋レベル別ショートカット */}
        <div className="relative z-10 flex-1 lg:w-[54%] space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/80 border border-sky-200 dark:border-sky-500/40 text-sky-800 dark:text-sky-300 font-mono text-xs font-bold">
            <span>シロクマ Qt×C++ラボ • Linux / WSLg 実践</span>
          </div>

          <h1
            className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 dark:text-white font-sans leading-[1.2]"
            style={{ wordBreak: 'auto-phrase' }}
          >
            Qt 6 × C++17 で<span className="text-sky-700 dark:text-sky-300"> 60fps 産業用 GUI / HMI</span> を作る
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans max-w-2xl">
            「QtのAPI暗記」ではなく「リアルタイム計器を作る」設計から学ぶ。CMake環境構築からシグナル＆スロット、QThread非同期波形描画、AppImage配布まで全{QT_CHAPTERS.length}章（準備編＋本編12章）で体系習得します。
          </p>

          <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-700 dark:text-slate-200">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-bold">全{QT_CHAPTERS.length}章（準備編+12章）</span>
            <span className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/70 border border-sky-200 dark:border-sky-500/40 text-sky-800 dark:text-sky-200 font-bold">Qt 6 / QML / CMake</span>
            <span className="px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/70 border border-sky-200 dark:border-sky-500/40 text-sky-800 dark:text-sky-200 font-bold">Ubuntu / WSLg・配布コード付</span>
          </div>

          {/* メインアクションボタングループ */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 pt-0.5">
            <button
              onClick={() => onSelectChapter('chapter-0')}
              className="px-5 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm sm:text-base shadow-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Rocket className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap">準備編（環境構築）から学ぶ</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            {onOpenPlaygroundModal && (
              <button
                onClick={onOpenPlaygroundModal}
                className="px-4 py-3 rounded-xl bg-sky-50 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-slate-700 text-sky-900 dark:text-sky-200 border border-sky-300 dark:border-sky-400/60 font-bold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 shadow-xs cursor-pointer shrink-0 whitespace-nowrap"
              >
                <Terminal className="w-4 h-4 text-sky-700 dark:text-sky-300 shrink-0" />
                <span className="whitespace-nowrap">Playground で試す</span>
              </button>
            )}

            {onOpenMilestoneModal && completedChapters.length > 0 && (
              <button
                onClick={onOpenMilestoneModal}
                className="hidden sm:flex px-3.5 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs sm:text-sm transition items-center justify-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
              >
                <Award className="w-4 h-4 text-sky-700 shrink-0" />
                <span>進捗 {completedChapters.length}/{QT_CHAPTERS.length}</span>
              </button>
            )}
          </div>

          {/* 経験・目的別ショートカット */}
          <div className="pt-1">
            <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-300 block mb-1.5">知りたいテーマから直接開く：</span>
            <div className="flex flex-wrap gap-2 text-xs font-sans">
              <button
                onClick={() => onSelectChapter('chapter-3')}
                className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900/90 hover:bg-sky-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-400 transition flex items-center gap-1 cursor-pointer font-semibold"
              >
                <span className="text-sky-700 dark:text-sky-400 font-bold">Ch.3</span> シグナル＆スロット ➔
              </button>
              <button
                onClick={() => onSelectChapter('chapter-5')}
                className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900/90 hover:bg-sky-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-400 transition flex items-center gap-1 cursor-pointer font-semibold"
              >
                <span className="text-sky-700 dark:text-sky-400 font-bold">Ch.5</span> QThreadマルチスレッド ➔
              </button>
              <button
                onClick={() => onSelectChapter('chapter-8')}
                className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-900/90 hover:bg-sky-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-sky-400 transition flex items-center gap-1 cursor-pointer font-semibold"
              >
                <span className="text-sky-700 dark:text-sky-400 font-bold">Ch.8</span> スマートポインタ所有権 ➔
              </button>
            </div>
          </div>
        </div>
        
        {/* 右側: HMIダッシュボードのモックアップとMISSION */}
        <div className="relative z-10 w-full lg:w-[46%] max-w-3xl lg:max-w-none flex flex-col gap-3">
          <div className="text-xs sm:text-sm font-bold text-cyan-700 dark:text-cyan-400 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
            TARGET: REALTIME DASHBOARD（最終制作物）
          </div>
          
          <div className="relative w-full rounded-2xl border border-cyan-400/50 dark:border-cyan-500/30 bg-[#040810] shadow-[0_0_32px_rgba(8,145,178,0.15)] overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[length:20px_20px] pointer-events-none"></div>
            
            <div className="flex items-center justify-between px-4 py-2 border-b border-cyan-500/20 bg-cyan-950/40">
              <span className="font-mono text-cyan-300 font-bold text-xs tracking-wider">HMI SYSTEM MONITORING</span>
              <div className="font-mono text-cyan-400 text-xs flex gap-3 font-bold">
                <span>CPU: <span className="text-cyan-300">12%</span></span>
                <span>FPS: <span className="text-white">60</span></span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row h-auto sm:h-[164px] relative z-10 p-2.5 gap-2.5">
              {/* メーターパネル */}
              <div className="w-full sm:w-1/3 bg-slate-900/75 rounded-xl border border-cyan-500/20 p-2 flex flex-col items-center justify-center relative">
                <span className="font-mono text-cyan-300/90 text-[10px] font-bold">MAIN THRUST</span>
                <svg viewBox="0 0 100 100" className="w-full max-w-[96px] mt-1 drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]">
                  <path d="M24.5,79.5 A36,36 0 1,1 75.5,79.5" fill="none" stroke="rgba(34,211,238,0.15)" strokeWidth="8" strokeLinecap="round" />
                  <path d="M24.5,79.5 A36,36 0 1,1 78.7,32.4" fill="none" stroke="url(#meterGrad)" strokeWidth="8" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="meterGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                  <circle cx="50" cy="54" r="4" fill="#22d3ee" />
                  <line x1="50" y1="54" x2="72" y2="37.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                  <text x="50" y="79" fill="#fff" fontSize="15" fontWeight="bold" fontFamily="monospace" textAnchor="middle">142</text>
                </svg>
              </div>

              {/* 波形パネル */}
              <div className="flex-1 bg-slate-900/75 rounded-xl border border-cyan-500/20 p-2 flex flex-col">
                <span className="font-mono text-cyan-300/90 text-[10px] font-bold mb-1 block">REALTIME SIGNAL (Qt Graphs)</span>
                <div className="flex-1 min-h-[82px] w-full bg-[#03060d] rounded-lg border border-cyan-500/20 relative overflow-hidden flex items-center justify-center p-1">
                   <svg className="w-full h-full opacity-90 drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]" preserveAspectRatio="none" viewBox="0 0 100 100">
                      <path d="M0,50 Q5,10 10,50 T20,50 T30,50 T40,50 T50,50 T60,50 T70,50 T80,50 T90,50 T100,50" fill="none" stroke="rgba(16,185,129,0.9)" strokeWidth="1.5">
                        <animate attributeName="d" values="M0,50 Q10,10 20,50 T40,50 T60,50 T80,50 T100,50; M0,50 Q10,90 20,50 T40,50 T60,50 T80,50 T100,50; M0,50 Q10,10 20,50 T40,50 T60,50 T80,50 T100,50" dur="2s" repeatCount="indefinite" />
                      </path>
                   </svg>
                </div>
              </div>
            </div>
          </div>

          {/* 実践的なMISSIONの提示（コンパクト） */}
          <div className="bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/60 px-4 py-3.5 rounded-2xl shadow-sm relative backdrop-blur-sm">
            <div className="inline-block bg-sky-700 text-white text-[10px] font-black px-2 py-0.5 rounded-sm tracking-widest mb-1">MISSION</div>
            <p className="text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-bold mb-0.5">Q. 60fps描画を止めずにセンサー通信し、異常警報(ALARM)を出すには？</p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              GUIスレッドをブロックしない QThread 分離と QML バインディングの鉄則を全章で作って理解します。
            </p>
          </div>
        </div>
      </section>

      {/* 🎬 YouTube ずんだもん解説動画セクション（全 2 本・12 話完全連動） */}
      <section aria-label="YouTube 解説動画" className="rounded-3xl bg-slate-950 border border-slate-800 p-6 sm:p-8 shadow-lg text-white space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/40 text-sky-300 font-mono text-xs font-bold mb-2">
              <span>YOUTUBE 解説動画連動 • 全 12 話チャプター付き</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
              ずんだもん解説動画で 16 分で全体像をつかむ
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              本サイトの全 12 章＆配布コード（<code className="text-sky-300">qt-examples.zip</code>）に対応した解説動画 2 本を YouTube で無料公開中！
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <a
              href="https://youtu.be/wCk7bgxBAis"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold transition-colors"
            >
              関連：モダン C++ 動画（全8話）↗
            </a>
            <a
              href="https://shirokuma-tech.jp/sonarsim/"
              className="px-3 py-1.5 rounded-xl bg-sky-700 hover:bg-sky-600 text-white font-bold transition-colors"
            >
              SonarSim 動画講座へ →
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <a
            href="https://youtu.be/LvvktGpUJok"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-400 overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 shadow-md"
          >
            <div className="w-full aspect-video relative shrink-0 bg-slate-900 overflow-hidden">
              <img
                src="https://i.ytimg.com/vi/LvvktGpUJok/maxresdefault.jpg"
                onError={(e) => {
                  e.currentTarget.src = 'https://i.ytimg.com/vi/LvvktGpUJok/hqdefault.jpg';
                }}
                alt="Qt 6 × C++17 リアルタイム GUI 実践 Part 1（Q01〜Q06）"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-md bg-black/85 text-white font-mono text-xs font-bold">8:00 • 全6話</span>
            </div>
            <div className="p-4 sm:p-5 flex flex-col justify-between gap-3 flex-1">
              <div>
                <span className="inline-block text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-400/40 mb-1.5">
                  Part 1 / Q01〜Q06（基礎〜60fps 波形）
                </span>
                <h3 className="text-sm sm:text-base font-black text-white group-hover:text-sky-300 transition-colors leading-snug">
                  Qt 6 × C++17 で 60fps リアルタイム GUI を作る！QML・MVVM・QThread 入門
                </h3>
              </div>
              <span className="text-xs sm:text-sm font-mono font-bold text-sky-300 flex items-center gap-1 whitespace-nowrap">
                <span>▶ YouTube で視聴する</span>
                <span>↗</span>
              </span>
            </div>
          </a>

          <a
            href="https://youtu.be/SPaCk9WuRZ4"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-400 overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 shadow-md"
          >
            <div className="w-full aspect-video relative shrink-0 bg-slate-900 overflow-hidden">
              <img
                src="https://i.ytimg.com/vi/SPaCk9WuRZ4/maxresdefault.jpg"
                onError={(e) => {
                  e.currentTarget.src = 'https://i.ytimg.com/vi/SPaCk9WuRZ4/hqdefault.jpg';
                }}
                alt="Qt 6 通信・テスト・AppImage 配布まで完結 Part 2（Q07〜Q12）"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-md bg-black/85 text-white font-mono text-xs font-bold">8:10 • 全6話</span>
            </div>
            <div className="p-4 sm:p-5 flex flex-col justify-between gap-3 flex-1">
              <div>
                <span className="inline-block text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-400/40 mb-1.5">
                  Part 2 / Q07〜Q12（通信〜AppImage 完結）
                </span>
                <h3 className="text-sm sm:text-base font-black text-white group-hover:text-sky-300 transition-colors leading-snug">
                  Qt 6 通信・テスト・AppImage 配布まで完結！QUdpSocket・perf・統合
                </h3>
              </div>
              <span className="text-xs sm:text-sm font-mono font-bold text-sky-300 flex items-center gap-1 whitespace-nowrap">
                <span>▶ YouTube で視聴する</span>
                <span>↗</span>
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* レガシー C++98 × Qt 6 / X11・Motif 実践移行トラック */}
      <section aria-label="レガシー C++98 から Qt 6 への実践トラック" className="rounded-2xl border border-cyan-300/70 dark:border-cyan-500/30 bg-gradient-to-r from-sky-50 via-cyan-50/80 to-indigo-50/80 dark:from-slate-900 dark:via-[#0b192c] dark:to-slate-900 p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-sky-600/10 dark:bg-sky-500/20 text-sky-900 dark:text-sky-300 font-mono text-[11px] font-bold">
              <span>C++98 × X11/MOTIF → QT 6.11 ARCHITECTURE</span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-sans">
              レガシー C++98 コアを守りながら Qt 6 GUI へ段階移行する実務パターン（Qt98Lab ＆ SonarSim）
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              既存 X11/Motif 計器コード（<strong>SonarSim v1.0</strong>）から学べるプロセス間通信と描画分離を、厳密 <code className="px-1 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 font-mono">-std=c++98</code> のコア層＋Qt 6 Widgets UI 層の 2 層構成（<strong>Qt98Lab</strong>）および QPA 仕組み解説へ繋いでいます。
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectChapter('x11-wayland-linux-graphics')}
              className="px-3.5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs sm:text-sm transition shadow-sm cursor-pointer"
            >
              X11・Motif vs Qt QPA 解説 →
            </button>
            <a
              href="https://shirokuma-tech.jp/sonarsim/code.html"
              className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 font-bold text-xs sm:text-sm transition no-underline"
            >
              SonarSim C++98 コード →
            </a>
            <a
              href="https://shirokuma-tech.jp/cpp/"
              className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 font-bold text-xs sm:text-sm transition no-underline"
            >
              C++98〜20 設計ラボ →
            </a>
          </div>
        </div>
      </section>

      {/* Introduction / Overview Section (折りたたみ整理) */}
      <details className="rounded-3xl bg-white/95 dark:bg-[#0a0f18] border border-slate-200 dark:border-slate-800 shadow-lg overflow-hidden group">
        <summary className="list-none cursor-pointer p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-sky-50/50 dark:hover:bg-slate-900/60 transition-colors">
          <div>
            <h2 className="text-xl sm:text-2xl font-black font-sans text-slate-900 dark:text-white">このサイトについて・対象読者・推奨開発環境（01〜03）</h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-sans mt-0.5">Qtの概要、想定読者、Ubuntu / Windows / macOS 前提環境</p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-300 font-bold text-xs shrink-0 border border-cyan-200 dark:border-cyan-500/30 group-open:hidden">開く ▼</span>
          <span className="px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs shrink-0 border border-slate-200 dark:border-slate-700 hidden group-open:inline">閉じる ▲</span>
        </summary>
        <div className="p-5 sm:p-7 pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <div className="bg-slate-50/80 dark:bg-slate-900/60 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 relative overflow-hidden">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="text-cyan-600 dark:text-cyan-400">01.</span> Qt（キュート）とは？
            </h3>
            <div className="space-y-3 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                車のメーターパネル（デジタルコックピット）、FA機器、医療モニターなど、「絶対にフリーズしてはいけない」「コンマ1秒の遅れが許されない」現場で採用されるC++ベースの産業用GUIフレームワークです。
              </p>
              <p>
                C++のロジックと画面描画を分離する基礎から始まり、最終的にマルチスレッドを用いた堅牢なダッシュボード構築を習得します。
              </p>
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
                <button
                  onClick={() => onSelectChapter('gui-framework-comparison')}
                  className="flex items-center gap-2 text-xs sm:text-sm font-bold text-cyan-700 dark:text-cyan-400 hover:text-cyan-800 bg-cyan-50 dark:bg-cyan-950/40 px-3 py-1.5 rounded-xl border border-cyan-200 dark:border-cyan-500/20 cursor-pointer"
                >
                  <span>【付録1】GUI比較（Web/Qt）</span>
                </button>
                <button
                  onClick={() => onSelectChapter('x11-wayland-linux-graphics')}
                  className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-500/20 cursor-pointer"
                >
                  <span>【付録2】X11・MotifとQPAの仕組み</span>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-slate-50/80 dark:bg-slate-900/60 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 relative overflow-hidden">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="text-emerald-600 dark:text-emerald-400">02.</span> 想定する対象読者
            </h3>
            <div className="space-y-3 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <ul className="list-disc list-inside space-y-1.5">
                <li>C++の基礎（クラス、ポインタ）を理解している方</li>
                <li>組み込み機器や産業用PCのHMI開発に興味がある方</li>
                <li>ネイティブGUIの王道アーキテクチャを学びたい方</li>
              </ul>
              <p className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 rounded-xl text-emerald-800 dark:text-emerald-400/90 text-xs sm:text-sm leading-relaxed">
                ※QtやCMake未経験でも、 準備編の環境セットアップから順を追って学べます。
              </p>
            </div>
          </div>

          <div className="bg-slate-50/80 dark:bg-slate-900/60 p-6 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 md:col-span-2">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="text-amber-600 dark:text-amber-400">03.</span> 開発環境と前提条件
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-200 mb-2 border-b border-slate-200 dark:border-slate-800 pb-1">・検証済み環境 ＆ 60fps 描画の設計根拠</h4>
                <ul className="space-y-1 text-slate-600 dark:text-slate-400 font-mono text-xs sm:text-sm">
                  <li>・OS: <span className="text-slate-900 dark:text-slate-200 font-semibold">Linux (Ubuntu 24.04 / 22.04 LTS 等)</span></li>
                  <li>・Language / Build: <span className="text-slate-900 dark:text-slate-200 font-semibold">C++17 / CMake</span></li>
                  <li>・Library: <span className="text-slate-900 dark:text-slate-200 font-semibold">Qt 6.4+ (Qt Quick Scene Graph / QCustomPlot)</span></li>
                  <li>・60fps根拠: <span className="text-slate-900 dark:text-slate-200 font-semibold">GUIスレッド非ブロック（QThread+RingBuffer）＆ 60Hz VSync 目標</span></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-200 mb-2 border-b border-slate-200 dark:border-slate-800 pb-1">※Windows/macOSでの学習</h4>
                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                  クロスプラットフォーム設計のため、Windows（Visual Studio / WSLg）やmacOS環境でもほぼ同一コードで学習可能です。
                </p>
              </div>
            </div>
          </div>
        </div>
        </div>
      </details>

      {/* カリキュラム一覧（ゆとりある3カラム＋図解プレビュー＋自然な日本語改行） */}
      <section className="pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <svg className="w-7 h-7 text-sky-700 dark:text-sky-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            <h2 className="text-2xl sm:text-3xl font-black font-sans text-slate-900 dark:text-white">カリキュラム一覧（図解プレビュー付き）</h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-500/30 text-xs font-sans text-sky-800 dark:text-sky-300">
            <span>環境構築から行うため<strong>【第0章】</strong>からスタート</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-5">
          {QT_CHAPTERS.map((chapter) => (
            <div
              key={chapter.id}
              onClick={() => onSelectChapter(chapter.slug)}
              className="group p-5 bg-white dark:bg-[#0c121e] rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-sky-400 dark:hover:border-sky-500/60 hover:bg-sky-50/30 dark:hover:bg-[#0f1725] transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-3.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-700/50 whitespace-nowrap">
                    {chapter.id === 0 ? 'CHAPTER 0 • 準備編' : `CHAPTER ${chapter.id}`}
                  </span>
                  <span className="text-[11px] font-sans font-semibold text-slate-500 dark:text-slate-400 truncate">
                    {chapter.badge}
                  </span>
                </div>

                {/* 図解ビジュアルプレビュー（余白なし15:7・カード幅いっぱいに大きく表示） */}
                <div className="aspect-[15/7] w-full rounded-xl bg-[#060c18] border border-slate-800 overflow-hidden mb-3.5 shadow-inner flex items-center justify-center">
                  {renderChapterMiniGraphic(chapter.id)}
                </div>

                <h3
                  className="text-slate-900 dark:text-slate-100 font-extrabold font-sans text-base leading-snug group-hover:text-sky-700 dark:group-hover:text-white transition-colors"
                  style={{ wordBreak: 'auto-phrase', overflowWrap: 'anywhere' }}
                >
                  {chapter.title}
                </h3>
                <p
                  className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2"
                  style={{ wordBreak: 'auto-phrase' }}
                >
                  {chapter.description}
                </p>
              </div>

              <div className="pt-1 flex items-center justify-between text-xs font-bold text-sky-700 dark:text-sky-400 border-t border-slate-100 dark:border-slate-800/80">
                <span>この章を開く</span>
                <span className="group-hover:translate-x-1 transition-transform">➔</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 推奨教材・学習リソース（折りたたみ） */}
      <NewsletterSection />

    </div>
  );
};

