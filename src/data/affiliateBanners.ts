export type AffiliateCategory = 'school' | 'career' | 'travel';

export interface A8BannerItem {
  id: string;
  programId?: string;
  category: AffiliateCategory;
  name: string;
  description: string;
  recommendedFor?: string;
  badge?: string;
  linkUrl: string;
  bannerImgUrl: string;
  trackingPixelUrl: string;
  textLinkAnchor?: string;
  textLinkUrl?: string;
  textTrackingPixelUrl?: string;
  width: number;
  height: number;
}

export interface BannerGroup {
  category: AffiliateCategory;
  type?: 'busy' | 'reward'; // 後方互換
  badge: string;
  title: string;
  subtitle: string;
  mascotSpeaker: 'sensei' | 'penguin';
  mascotComment: string;
  banners: A8BannerItem[];
}

// 🎓 ① 学習・耳読・資格（ノンバナー・公式テキストリンク中心）
export const SCHOOL_BANNERS: BannerGroup = {
  category: 'school',
  type: 'busy',
  badge: 'Qt・Linuxスキルアップ支援',
  title: 'Qt×C++17実装と合わせて伸ばす耳学習・資格＆開発講座',
  subtitle: '通勤中の耳学習（無料体験）から資格定額・実践カリキュラムまで負担の小さい順に厳選しました。',
  mascotSpeaker: 'sensei',
  mascotComment:
    'イベントループやマルチスレッド設計は反復が命じゃ！スキマ時間の耳インプットも活用すると理解がグッと定着するぞ。',
  banners: [
    {
      id: 'school-audible',
      programId: 's00000027126001',
      category: 'school',
      name: 'Amazon Audible',
      description:
        '設計思想やビジネス・教養書を通勤・作業移動中に音声インプット。無料期間内の解約も簡単に行えます。',
      recommendedFor: 'まずは¥0から日々のインプット時間を増やしたい方',
      badge: '30日間無料体験',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
      textLinkAnchor: 'Audibleプレミアムプラン 30日間無料体験',
      width: 0,
      height: 0,
    },
    {
      id: 'school-onsuku',
      programId: 's00000018694001',
      category: 'school',
      name: 'オンスク.JP',
      description:
        '月額定額でIT・セキュリティ・情報処理関連を含む資格講座が学び放題。スキマ時間の動画確認に最適。',
      recommendedFor: '情報処理技術者試験や周辺資格も並行で対策したい方',
      badge: '定額ウケホーダイ',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BADDJ+5K1O1E+408S+5YJRM',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BADDJ+5K1O1E+408S+5YJRM',
      textLinkAnchor: '様々な資格学習が1078円でウケホーダイ！【オンスク.JP】',
      width: 0,
      height: 0,
    },
    {
      id: 'school-audiobook',
      programId: 's00000015623001',
      category: 'school',
      name: 'audiobook.jp',
      description:
        '日本語の技術ビジネス書や勉強法書籍が充実。Audibleと聴きたいラインナップを比較して選べます。',
      recommendedFor: '国内IT書・実用書を倍速で聴き放題したい方',
      badge: '日本語書籍充実',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3TJ5IQ+3CJQ+5YRHE',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www18.a8.net/0.gif?a8mat=4BIV7T+3TJ5IQ+3CJQ+5YRHE',
      textLinkAnchor: 'オーディオブック聴き放題なら - audiobook.jp',
      width: 0,
      height: 0,
    },
    {
      id: 'school-deitora',
      programId: 's00000025787001',
      category: 'school',
      name: 'デイトラ',
      description:
        '現場のWeb開発やフロントUI設計を体系的に学べるコスパ重視のオンラインスクール。',
      recommendedFor: 'Web開発も含めて実務レベルのUI・フロント力を広げたい方',
      badge: '実践カリキュラム',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLE+3WIBJM+5IZ2+5YRHE',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BACLE+3WIBJM+5IZ2+5YRHE',
      textLinkAnchor: '『デイトラ』で仕事につながるWebスキルを身につけよう！',
      width: 0,
      height: 0,
    },
  ],
};

// 💼 ② Qt・組込みHMI・ITキャリア支援
export const CAREER_BANNERS: BannerGroup = {
  category: 'career',
  badge: 'HMI・C++・組込みエンジニア支援',
  title: 'Qt×Linux・HMI設計スキルを正当評価する転職＆キャリア相談',
  subtitle: '車載/産業機器メーカー系開発からITエンジニア・フリーランス案件まで、専門領域別に選びました。',
  mascotSpeaker: 'penguin',
  mascotComment:
    'Qtで60fpsリアルタイム計器や非同期通信が作れるスキルは希少価値が高いっす！まずは市場評価をチェックしてみましょう〜！',
  banners: [
    {
      id: 'career-makers',
      programId: 's00000024757005',
      category: 'career',
      name: 'メーカーズジョブ',
      description:
        '車載コックピット・産業装置・医療機器のHMI/Qt×Linux開発と非常に相性の良いメーカー特化転職エージェントです。',
      recommendedFor: '車載・産業装置・組込み機器のソフトウェア開発を狙う方',
      badge: 'メーカー・HMI特化',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLI+DB9YR6+5B0Y+TRVYQ',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www10.a8.net/0.gif?a8mat=4BACLI+DB9YR6+5B0Y+TRVYQ',
      textLinkAnchor: 'メーカー・製造業に特化！経験豊富なコンサルが導く転職支援【メーカーズジョブ】',
      width: 0,
      height: 0,
    },
    {
      id: 'career-company',
      programId: 's00000027288001',
      category: 'career',
      name: 'キャリアカンパニー',
      description:
        '未経験や学習段階からITエンジニアを目指す方向けの伴走型相談窓口。ポートフォリオの見せ方も相談できます。',
      recommendedFor: 'C++/Linux学習中から初めてのIT業界挑戦を目指す方',
      badge: '未経験OK・伴走型',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGNCK+H9LBM+5UK0+5YJRM',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGNCK+H9LBM+5UK0+5YJRM',
      textLinkAnchor: 'IT業界特化！未経験に徹底的に寄り添う伴走型転職支援サービス【キャリアカンパニー】',
      width: 0,
      height: 0,
    },
    {
      id: 'career-techgo',
      programId: 's00000024757003',
      category: 'career',
      name: 'TechGO（テックゴー）',
      description:
        'C++/Linux/分散処理などの実務経験をハイクラス条件へ繋ぐITエンジニア専門転職サポート。',
      recommendedFor: '開発経験があり年収アップ・技術レベルの高い現場を探したい方',
      badge: 'IT専門・年収UP',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLI+D8W8C2+5B0Y+I0D1U',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www15.a8.net/0.gif?a8mat=4BACLI+D8W8C2+5B0Y+I0D1U',
      textLinkAnchor: 'TechGO（テックゴー）ハイクラスに届くエンジニア転職',
      width: 0,
      height: 0,
    },
    {
      id: 'career-it-kyujin',
      programId: 's00000021505001',
      category: 'career',
      name: 'IT求人ナビ フリーランス',
      description:
        '組込みC++/Qt・バックエンド開発の高単価フリーランス案件が充実。独立・副業の単価比較にも有用。',
      recommendedFor: '業務委託・フリーランスとして開発単価を上げたい方',
      badge: '高単価IT案件',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGAUX+EJXH4I+4LXM+626XU',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www16.a8.net/0.gif?a8mat=4BGAUX+EJXH4I+4LXM+626XU',
      textLinkAnchor: 'フリーランスエンジニアに安心保証と豊富な案件紹介',
      width: 0,
      height: 0,
    },
  ],
};

// 🖥️ ③ Linux実機PC・VPS・デプロイ環境
export const TRAVEL_BANNERS: BannerGroup = {
  category: 'travel',
  type: 'reward', // 後方互換
  badge: 'Qt実機検証・Linux開発環境',
  title: 'Ubuntu検証マシン・VPS・配布基盤を揃える開発環境ツール',
  subtitle: 'Qt 6実機テストやAppImage配布、UDPデータ配信テストにそのまま使える環境を集めました。',
  mascotSpeaker: 'sensei',
  mascotComment:
    'linuxdeployqtでの配布確認やQUdpSocketの実データ送受信は、Linux検証環境を1台持っておくと安心感が段違いじゃぞ！',
  banners: [
    {
      id: 'qt-pc-wrap',
      programId: 's00000022569001',
      category: 'travel',
      name: 'PC WRAP（Ubuntu実機検証PC）',
      description:
        '長期保証付きの手頃な中古PC専門店。Qt 6のOpenGL/Scene Graph描画をテストするLinux実機用サブマシンに最適です。',
      recommendedFor: '手元にUbuntu＋Qt Creatorの検証機を低コストで用意したい方',
      badge: '長期保証・検証サブ機',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3U4L4I+4U56+5YRHE',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BIV7T+3U4L4I+4U56+5YRHE',
      textLinkAnchor: '長期保証付きで常時400種4000台の中古PCを販売【PC WRAP】',
      width: 0,
      height: 0,
    },
    {
      id: 'qt-xserver-vps',
      programId: 's00000001642013',
      category: 'travel',
      name: 'XServer VPS',
      description:
        'Ubuntu / AlmaLinux環境を数分で起動。テレメトリ送信側プロセスやheadlessテスト・Dockerビルドに便利です。',
      recommendedFor: 'UDP/TCP通信相手やCIビルド用Linuxサーバーを手軽に立てたい方',
      badge: 'Linuxサーバー',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3F8R02+CO4+25FF82',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www11.a8.net/0.gif?a8mat=4BIV7T+3F8R02+CO4+25FF82',
      textLinkAnchor: 'VPSでいろいろ試すなら『XServer VPS』',
      width: 0,
      height: 0,
    },
    {
      id: 'qt-sakura-vps',
      programId: 's00000001717002',
      category: 'travel',
      name: 'さくらのVPS',
      description:
        '2週間無料お試し対応。テスト送信サーバやLinux上でのCIビルド・SSHリモート環境を手頃な月額で確保できます。',
      recommendedFor: 'OSを選んで低コストにLinux検証用VPSを試したい方',
      badge: '2週間無料お試し',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3FU6LU+D8Y+C0QPE',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www19.a8.net/0.gif?a8mat=4BIV7T+3FU6LU+D8Y+C0QPE',
      textLinkAnchor: '選べるプランとOS！さくらのVPS',
      width: 0,
      height: 0,
    },
    {
      id: 'qt-minisforum',
      programId: 's00000026462001',
      category: 'travel',
      name: 'MINISFORUM（Ubuntu / Qt検証用ミニPC）',
      description:
        'デスク脇に置けるコンパクトな高性能ミニPC。Ubuntuデスクトップ導入とQt 6実機GUIベンチマークに便利です。',
      recommendedFor: '自宅デスクでLinux GUI実機・GPU描画検証機を別途用意したい方',
      badge: 'Linux GUI実機PC',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLE+4WTRG2+5O6K+5YJRM',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www15.a8.net/0.gif?a8mat=4BACLE+4WTRG2+5O6K+5YJRM',
      textLinkAnchor: 'ミニPC専門店【Minisforum】',
      width: 0,
      height: 0,
    },
    {
      id: 'qt-mixhost',
      programId: 's00000016565006',
      category: 'travel',
      name: 'mixhost（ポートフォリオ公開サーバー）',
      description:
        '作成したQtアプリの紹介サイトやAppImage配布ページを公開できる専用クラウドサーバー。',
      recommendedFor: '自作ツールの紹介ページ・ドキュメントを自分のサイトで公開したい方',
      badge: '専用クラウド',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3HMHF6+3JTE+ZQNG2',
      bannerImgUrl: '',
      trackingPixelUrl: 'https://www17.a8.net/0.gif?a8mat=4BIV7T+3HMHF6+3JTE+ZQNG2',
      textLinkAnchor: 'お客様だけで独占できるプレミアムな専用クラウドレンタルサーバー',
      width: 0,
      height: 0,
    },
  ],
};

export const AFFILIATE_GROUPS: Record<AffiliateCategory, BannerGroup> = {
  school: SCHOOL_BANNERS,
  career: CAREER_BANNERS,
  travel: TRAVEL_BANNERS,
};

export const BUSY_BANNERS = SCHOOL_BANNERS;
export const REWARD_BANNERS = TRAVEL_BANNERS;
