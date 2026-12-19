import React from 'react';
import { X, Folder, Terminal, Check, Copy, Download } from 'lucide-react';

interface SourceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SourceModal: React.FC<SourceModalProps> = ({ isOpen, onClose }) => {
  const [copiedCmd, setCopiedCmd] = React.useState<boolean>(false);

  if (!isOpen) return null;

  const downloadUrl =
    typeof window !== 'undefined' && window.location.pathname.startsWith('/qt')
      ? '/qt/downloads/qt-examples.zip'
      : '/downloads/qt-examples.zip';

  const buildCmd = `unzip qt-examples.zip -d qt-examples
cd qt-examples/ch12-complete-dashboard
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j`;

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(buildCmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-[#0c121e] border border-slate-300 dark:border-slate-700 shadow-2xl p-6 overflow-hidden max-h-[90vh] overflow-y-auto scrollbar-thin">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="閉じる"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 text-cyan-700 dark:text-cyan-400 mb-3">
          <Terminal className="w-6 h-6" />
          <h2 className="text-xl font-bold font-mono text-slate-900 dark:text-white">ローカル実行用 Qt × C++ プロジェクト一式</h2>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300 mb-4 leading-relaxed font-sans">
          本教材の Qt 6 / QML / C++ サンプルコード（全 13 章：準備編＋第 1〜12 章）を、Linux / WSL2（Ubuntu 24.04 Qt 6.4+）でそのまま CMake ビルドできるプロジェクト一式として配布しています。
        </p>

        {/* ダウンロードCTAカード */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-50 via-sky-50 to-blue-50 dark:from-cyan-950/70 dark:via-slate-900 dark:to-blue-950/70 border border-cyan-300 dark:border-cyan-500/40 mb-5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-center sm:justify-start gap-2 flex-wrap">
              <span className="text-base">📦</span>
              <span>全 13 章の Qt 6 × C++ 実機サンプル一式</span>
              <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-500/30">
                ZIP形式 (CMake + QML + C++)
              </span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300">
              各章の CMakeLists.txt・ViewModel・WorkerThread・波形描画・UDP 受信・テスト・AppImage スクリプトを収録。
            </p>
          </div>
          <a
            href={downloadUrl}
            download="qt-examples.zip"
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-bold font-mono text-sm transition shadow-lg shadow-cyan-500/30 active:scale-95 flex items-center justify-center gap-2 flex-shrink-0"
          >
            <Download className="w-4 h-4 text-slate-950" />
            <span>ZIPをダウンロード</span>
          </a>
        </div>

        {/* ファイルツリー */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-300 space-y-1.5 mb-5">
          <div className="flex items-center gap-2 text-cyan-700 dark:text-cyan-300 font-bold">
            <Folder className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
            <span>qt-examples/</span>
          </div>
          <div className="pl-5 space-y-1">
            <div className="text-amber-700 dark:text-amber-300 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4 flex-shrink-0" />
              <span>ch00-env-setup / ch01-qml-basics / ch02-qml-layout（環境構築・QML 設計）</span>
            </div>
            <div className="text-blue-700 dark:text-blue-300 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4 flex-shrink-0" />
              <span>ch03-data-binding / ch04-gauges（Signal &amp; Slot・Q_PROPERTY・計器 UI）</span>
            </div>
            <div className="text-emerald-700 dark:text-emerald-300 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4 flex-shrink-0" />
              <span>ch05-multithreading / ch06-realtime-waveform（WorkerObject・RingBuffer・波形）</span>
            </div>
            <div className="text-purple-700 dark:text-purple-300 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4 flex-shrink-0" />
              <span>ch07-udp-receiver / ch08-memory-management（UDP 受信・スマートポインタ）</span>
            </div>
            <div className="text-cyan-700 dark:text-cyan-300 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4 flex-shrink-0" />
              <span>ch09-test-automation / ch10-performance-profiling / ch11-deployment</span>
            </div>
            <div className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-2">
              <Folder className="w-4 h-4 flex-shrink-0" />
              <span>ch12-complete-dashboard/（完成版 産業用リアルタイムダッシュボード）</span>
            </div>
          </div>
        </div>

        {/* CMakeビルドコマンド */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs sm:text-sm font-mono text-slate-600 dark:text-slate-400">
            <span>第 12 章（完成版ダッシュボード）の CMake ビルドコマンド:</span>
            <button
              onClick={handleCopyCmd}
              className="flex items-center gap-1.5 text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 font-sans font-medium"
            >
              {copiedCmd ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-600 dark:text-slate-400" />}
              <span>{copiedCmd ? 'コピー完了' : 'コピー'}</span>
            </button>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-xs sm:text-sm font-mono text-emerald-300 dark:text-emerald-400 whitespace-pre overflow-x-auto">
            {buildCmd}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <a
            href={downloadUrl}
            download="qt-examples.zip"
            className="inline-flex items-center gap-2 text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 text-xs sm:text-sm font-mono font-bold transition"
          >
            <Download className="w-4 h-4" />
            <span>qt-examples.zip を直接ダウンロード</span>
          </a>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-200 text-sm font-mono font-bold transition ml-auto cursor-pointer"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
};
