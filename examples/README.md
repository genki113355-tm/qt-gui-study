# シロクマQt×C++ラボ サンプルコード一覧

本ディレクトリには、Webサイト「シロクマQt×C++ラボ（https://shirokuma-tech.jp/qt/）」で解説されている全 13 章（準備編＋第 1〜12 章）の Qt 6 / CMake プロジェクトが収録されています。

---

## 📁 章別ディレクトリ構成

| ディレクトリ | 章・内容 | 技術スタック |
| :--- | :--- | :--- |
| **`ch00-env-setup/`** | 🔰 準備編：開発環境セットアップ | Qt 6.4+, CMake, Ninja, C++17 |
| **`ch01-qml-basics/`** | 第1章：Qt/QMLクイックスタート | QML宣言型シーングラフ, C++ハイブリッド |
| **`ch02-qml-layout/`** | 第2章：ダッシュボード画面レイアウト | `RowLayout`, `GridLayout`, `anchors` |
| **`ch03-data-binding/`** | 第3章：シグナル＆スロット／データバインディング | `Q_PROPERTY`, `Q_INVOKABLE`, `SensorViewModel` |
| **`ch04-gauges/`** | 第4章：C++ と QML の分離（MVVM） | `SystemMonitor`, `Q_PROPERTY`, `ProgressBar` |
| **`ch05-multithreading/`** | 第5章：QThread とマルチスレッド | `moveToThread`, `WorkerObject`, `QueuedConnection` |
| **`ch06-realtime-waveform/`** | 第6章：60fps リアルタイム波形描画 | `QQuickPaintedItem`, 固定長 `RingBuffer` |
| **`ch07-udp-receiver/`** | 第7章：産業用非同期 UDP 受信 | `QUdpSocket`, `readyRead`, `#pragma pack(1)` |
| **`ch08-memory-management/`** | 第8章：メモリ管理とスマートポインタ | `QObject` 親子ツリー, `std::shared_ptr`, `QPointer` |
| **`ch09-test-automation/`** | 第9章：Qt Test と CTest 自動化 | `Qt Test`, `QVERIFY`, `QCOMPARE`, `CTest` |
| **`ch10-performance-profiling/`** | 第10章：パフォーマンス・プロファイリング | `Valgrind`, `Linux perf`, `Hotspot`, `QML Profiler` |
| **`ch11-deployment/`** | 第11章：Linux 配布と AppImage 化 | `linuxdeployqt`, `AppImage`, `.so` 同梱 |
| **`ch12-complete-dashboard/`** | 第12章：総合演習：産業用ダッシュボード | 全機能統合（マルチスレッド・波形・UDP・QML） |

---

## 🚀 ビルド＆実行方法

### 前提条件
- Qt 6.4 以上（Ubuntu 24.04 標準 `apt` の Qt 6.4.2 以降で動作。Core, Gui, Quick, Network, Widgets, Test）
- CMake 3.20 以上
- C++17 対応コンパイラ（GCC 11+, Clang 14+, MSVC 2019+）
- Ninja（推奨）

### ビルドコマンド例（第12章ダッシュボードの場合）
```bash
# 1. プロジェクトディレクトリへ移動
cd examples/ch12-complete-dashboard

# 2. ビルドディレクトリ作成とCMake設定
cmake -B build -G Ninja -DCMAKE_BUILD_TYPE=Release

# 3. ビルド実行
cmake --build build

# 4. アプリケーション実行
./build/Ch12_DashboardComplete
```
