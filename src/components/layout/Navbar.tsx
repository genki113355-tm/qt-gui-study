import React from 'react';
import { ThemeToggle } from '../common/ThemeToggle';
import { Home, Menu, Code2, Terminal } from 'lucide-react';

interface NavbarProps {
  currentChapterId: number;
  onSelectChapter: (slug: string) => void;
  onToggleSidebar: () => void;
  onOpenSourceModal: () => void;
  onOpenPlaygroundModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectChapter,
  onToggleSidebar,
  onOpenSourceModal,
  onOpenPlaygroundModal,
}) => {
  return (
    <header className="h-14 bg-white/85 dark:bg-[#0a0f18]/95 backdrop-blur-md border-b border-slate-200 dark:border-cyan-500/20 flex items-center justify-between px-3 sm:px-6 sticky top-0 z-50 transition-colors duration-300 shadow-sm">
      {/* 左エリア：サイドバー開閉 ＆ TOPボタン ＆ サイトタイトル */}
      <div className="flex items-center gap-2.5 sm:gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-600 dark:text-slate-400 hover:text-sky-600 dark:hover:text-cyan-400 lg:hidden rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
          aria-label="メニューを開く"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          onClick={() => onSelectChapter('top')}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-cyan-950/50 border border-sky-200 dark:border-cyan-500/30 text-sky-700 dark:text-cyan-300 hover:bg-sky-100 dark:hover:bg-cyan-900/60 transition-all font-mono font-bold text-sm shadow-xs cursor-pointer active:scale-95"
          aria-label="トップページへ戻る"
        >
          <Home className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
          <span>TOP</span>
        </button>

        <div className="hidden md:flex items-center gap-2.5 pl-2.5 border-l border-slate-200 dark:border-slate-800">
          <img
            src="/images/characters/shirokuma_sensei.webp"
            alt="シロクマ先生"
            width={28}
            height={28}
            className="w-7 h-7 rounded-full object-cover border border-sky-400/50 shadow-xs"
          />
          <span className="font-bold font-sans text-base text-slate-800 dark:text-slate-200 tracking-tight">
            シロクマQt×C++ラボ
          </span>
          <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-cyan-950 text-sky-700 dark:text-cyan-300 border border-sky-200 dark:border-cyan-500/30">
            Qt 6 / C++17
          </span>
        </div>
      </div>

      {/* 右エリア：便利ツール ＆ ☀️/🌙 テーマ切り替えトグル */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* ソースコード一括モーダル */}
        <button
          onClick={onOpenSourceModal}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-mono font-semibold text-slate-700 dark:text-slate-100 bg-slate-100/90 dark:bg-slate-800/90 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-slate-700/80 transition-colors border border-slate-300 dark:border-slate-600 cursor-pointer whitespace-nowrap"
          title="全章のソースコード一覧を見る"
        >
          <Code2 className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0" />
          <span>ソース一覧</span>
        </button>

        {/* C++ Playgroundモーダル */}
        <button
          onClick={onOpenPlaygroundModal}
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-mono font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50/90 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors border border-emerald-300 dark:border-emerald-500/40 cursor-pointer whitespace-nowrap"
          title="オンラインC++コード実行ラボ"
        >
          <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>Playground</span>
        </button>

        {/* ☀️ / 🌙 テーマ切り替えトグル（重要） */}
        <ThemeToggle showLabel={true} />

        <a
          href="https://shirokuma-tech.jp/"
          className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-600 transition-colors whitespace-nowrap shrink-0"
          title="シロクマTech 総合ポータルトップへ戻る"
        >
          総合トップ
        </a>
      </div>
    </header>
  );
};
