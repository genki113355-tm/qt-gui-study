import React, { useState } from 'react';
import {
  SCHOOL_BANNERS,
  CAREER_BANNERS,
  TRAVEL_BANNERS,
  A8BannerItem,
} from '../../data/affiliateBanners';
import {
  Sparkles,
  Award,
  Briefcase,
  Monitor,
  CalendarCheck2,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  GraduationCap,
} from 'lucide-react';

interface SidebarBannersProps {
  currentChapterSlug: string;
}

const getChapterMascotTip = (slug: string): string => {
  switch (slug) {
    case 'top':
      return 'Linux×C++で動くリアルタイムHMI！まずは準備編（Chapter 0）から環境を整えてスタートじゃ！';
    case 'chapter-0':
      return 'CMake と Ninja・Qt 6 ツールチェーンの整え方を押さえれば、実機ビルドが一気にスムーズになるぞ！';
    case 'chapter-1':
      return 'CMakeLists.txt の find_package(Qt6) と qt_add_qml_module がモダン Qt 6 開発の要じゃ！';
    case 'chapter-2':
      return 'ダッシュボードの全体レイアウトを RowLayout / ColumnLayout で組めば画面リサイズにも強い UI が作れるぞ！';
    case 'chapter-3':
      return 'シグナル＆スロット接続は Qt の心臓部！ラムダや型安全 connect でイベント駆動を極めるのじゃ！';
    case 'chapter-4':
      return 'Q_PROPERTY と QML バインディングで C++ ロジックと画面を疎結合に分けるのがプロ設計じゃ！';
    case 'chapter-5':
      return 'ワーカースレッドから直接 UI を弄ってはならぬ！moveToThread とシグナル経由で安全に通知するのじゃ！';
    case 'chapter-6':
      return 'RingBuffer と QQuickItem（Scene Graph）を組み合わせれば 60fps でも途切れない高速波形が描けるぞ！';
    case 'chapter-7':
      return 'QUdpSocket の readyRead をイベントループに載せて非同期受信！std::memcpy で構造体へ安全展開しよう！';
    case 'chapter-8':
      return 'std::unique_ptr と Qt の親子メモリ管理（QObject parent-child）の境界を明確にして解放漏れを防ぐのじゃ！';
    case 'chapter-9':
      return 'QTest と SignalSpy で通信・ビジネスロジックの自動テストを回し、品質を仕組みで担保しよう！';
    case 'chapter-10':
      return 'perf / FlameGraph と QElapsedTimer で 16ms 予算内のどこにホットスポットがあるか特定するのじゃ！';
    case 'chapter-11':
      return 'linuxdeployqt と AppImage 化を押さえれば、顧客の Ubuntu 環境へ依存ゼロで即配布できるぞ！';
    case 'chapter-12':
      return '全章総まとめの産業用テレメトリダッシュボード！UDP 実データ受信と 60fps 波形を統合完成させよう！';
    default:
      return 'C++とQtの組み合わせはGUI開発の最強タッグ！着実に手を動かして習得するのじゃ！';
  }
};

export const SidebarBanners: React.FC<SidebarBannersProps> = ({
  currentChapterSlug,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  const items: { item: A8BannerItem; icon: React.ReactNode; pillClass: string; btnClass: string }[] = [
    {
      item: SCHOOL_BANNERS.banners[0],
      icon: <Award className="w-3 h-3 text-amber-600 dark:text-amber-400 shrink-0" />,
      pillClass: 'text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/60',
      btnClass: 'bg-amber-600 hover:bg-amber-500',
    },
    {
      item: CAREER_BANNERS.banners[0],
      icon: <Briefcase className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />,
      pillClass: 'text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/60',
      btnClass: 'bg-emerald-600 hover:bg-emerald-500',
    },
    {
      item: TRAVEL_BANNERS.banners[0],
      icon: <Monitor className="w-3 h-3 text-cyan-600 dark:text-cyan-400 shrink-0" />,
      pillClass: 'text-cyan-800 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60 border-cyan-200 dark:border-cyan-800/60',
      btnClass: 'bg-cyan-600 hover:bg-cyan-500',
    },
    {
      item: SCHOOL_BANNERS.banners[1],
      icon: <CalendarCheck2 className="w-3 h-3 text-sky-600 dark:text-sky-400 shrink-0" />,
      pillClass: 'text-sky-800 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800/60',
      btnClass: 'bg-sky-600 hover:bg-sky-500',
    },
  ].filter((x) => Boolean(x.item));

  return (
    <div className="w-full space-y-3 font-sans select-none">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="w-full flex items-center justify-between p-2 rounded-xl text-left bg-sky-50/80 dark:bg-slate-900/90 border border-sky-200/80 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-cyan-300 dark:hover:border-cyan-500/50 transition cursor-pointer"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-2 text-xs font-bold text-sky-900 dark:text-cyan-300">
          <GraduationCap className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
          <span>学習・実機・キャリア応援 (PR)</span>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-slate-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400" />
        )}
      </button>

      {isExpanded && (
        <div className="space-y-3 animate-fadeIn">
          <div className="rounded-2xl border border-cyan-200 dark:border-cyan-500/30 bg-gradient-to-br from-cyan-50/80 via-white to-sky-50/40 dark:from-slate-900/90 dark:via-[#0c121e] dark:to-slate-950 p-3 shadow-xs space-y-2">
            <div className="flex items-start gap-2.5">
              <img
                src="/images/characters/shirokuma_sensei.png"
                alt="シロクマ先生"
                className="w-9 h-9 rounded-full object-cover border-2 border-cyan-400 shadow-xs shrink-0 mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 text-xs font-bold text-cyan-900 dark:text-cyan-300">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                  <span>シロクマ学習アドバイス</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mt-1 font-sans">
                  {getChapterMascotTip(currentChapterSlug)}
                </p>
              </div>
            </div>
          </div>

          {items.map(({ item, icon, pillClass, btnClass }) => {
            const href = item.textLinkUrl || item.linkUrl;
            const pixel = item.textTrackingPixelUrl || item.trackingPixelUrl;
            const anchor = item.textLinkAnchor || item.name;
            return (
              <div
                key={item.id}
                className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c121e]/90 p-3 shadow-xs space-y-2 transition-all hover:border-cyan-300 dark:hover:border-cyan-500/40"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className={`text-xs font-bold border px-2 py-0.5 rounded-full flex items-center gap-1 truncate ${pillClass}`}>
                    {icon}
                    <span className="truncate">{item.badge || item.name}</span>
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-bold px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 shrink-0">
                    PR
                  </span>
                </div>
                <div>
                  <div className="text-xs font-black text-slate-900 dark:text-slate-100 truncate">{item.name}</div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <a
                  href={href}
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  data-affiliate-slot="qt-left-sidebar"
                  data-a8-program={item.programId || ''}
                  className={`w-full inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-xl text-xs font-bold text-white transition-colors text-center ${btnClass}`}
                >
                  <span className="leading-snug">{anchor}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                {pixel && (
                  <img
                    src={pixel}
                    width={1}
                    height={1}
                    alt=""
                    style={{ border: 0, position: 'absolute', opacity: 0, pointerEvents: 'none' }}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
