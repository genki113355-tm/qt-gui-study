export interface AffiliateItem {
  id: string;
  category: 'busy' | 'reward';
  badge: string;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  buttonText: string;
  linkUrl: string;
  pixelUrl?: string;
  programId?: string;
  isExternal: boolean;
}

export const AFFILIATE_DATA: {
  busy: AffiliateItem[];
  reward: AffiliateItem[];
} = {
  busy: [
    {
      id: 'qt-audible-item',
      category: 'busy',
      badge: '30日間無料体験',
      emoji: '🎧',
      title: 'Amazon Audible（移動中の耳学習）',
      subtitle: '設計・思考法や技術教養をスキマ時間に音声インプット',
      description:
        'PCから離れる時間も設計力向上に活かせるオーディオブック定額。無料体験期間内の解約も簡単です。',
      points: [
        '初回30日間の無料体験からスタート可能',
        'オフライン再生＆倍速再生で効率インプット',
        '通勤・家事中のハンズフリー復習に最適',
      ],
      buttonText: 'Audibleプレミアムプラン 30日間無料体験',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
      pixelUrl: 'https://www12.a8.net/0.gif?a8mat=4BGAV1+584ZXU+5TB0+5Z6WY',
      programId: 's00000027126001',
      isExternal: true,
    },
    {
      id: 'qt-onsuku-item',
      category: 'busy',
      badge: '定額スキル学習',
      emoji: '📘',
      title: 'オンスク.JP（資格学習ウケホーダイ）',
      subtitle: 'スキマ時間でIT基礎・資格知識を手軽に動画復習',
      description:
        '月額定額で多彩な資格講座が学び放題。C++/Linux開発とあわせて情報処理資格も補強できます。',
      points: [
        'スマホ＆PC両対応の動画＋問題演習',
        'IT系資格からビジネス教養まで幅広くカバー',
        '1日10分単位のスキマ学習向き',
      ],
      buttonText: '様々な資格学習が1078円でウケホーダイ！【オンスク.JP】',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BADDJ+5K1O1E+408S+5YJRM',
      pixelUrl: 'https://www13.a8.net/0.gif?a8mat=4BADDJ+5K1O1E+408S+5YJRM',
      programId: 's00000018694001',
      isExternal: true,
    },
  ],
  reward: [
    {
      id: 'qt-pcwrap-item',
      category: 'reward',
      badge: '実機Ubuntu検証用PC',
      emoji: '💻',
      title: 'PC WRAP（長期保証付き中古PC）',
      subtitle: 'Qt 6 + OpenGLを実機Linuxで走らせる検証サブ機を手頃に導入',
      description:
        '長期保証付きの中古PCでUbuntu＋Qt Creator専用環境を構築。GPU/Scene Graph描画を遠慮なく実験できます。',
      points: [
        '長期保証付きで安心のプロ向け中古ラインアップ',
        'Linux専用機として導入しやすい価格帯',
        'ハードウェアデバッグやシリアル/UDP試験にも便利',
      ],
      buttonText: '長期保証付きで常時400種4000台の中古PCを販売【PC WRAP】',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BIV7T+3U4L4I+4U56+5YRHE',
      pixelUrl: 'https://www19.a8.net/0.gif?a8mat=4BIV7T+3U4L4I+4U56+5YRHE',
      programId: 's00000022569001',
      isExternal: true,
    },
    {
      id: 'qt-makers-item',
      category: 'reward',
      badge: 'HMI・メーカー転職',
      emoji: '🏭',
      title: 'メーカーズジョブ（製造業・制御開発特化）',
      subtitle: 'Qt×Linux・組込みHMIスキルが最も評価される開発現場へ',
      description:
        '車載・産業装置・精密機器メーカーの開発案件に強い転職支援。スキル整理や市場価値相談にも使えます。',
      points: [
        '製造業・組込みHMI/制御ソフト領域に完全特化',
        'C++/Qt経験を正しく評価する求人を紹介',
        '相談・市場価値チェックは完全無料',
      ],
      buttonText: 'メーカー・製造業に特化！経験豊富なコンサルが導く転職支援【メーカーズジョブ】',
      linkUrl: 'https://px.a8.net/svt/ejp?a8mat=4BACLI+DB9YR6+5B0Y+TRVYQ',
      pixelUrl: 'https://www10.a8.net/0.gif?a8mat=4BACLI+DB9YR6+5B0Y+TRVYQ',
      programId: 's00000024757005',
      isExternal: true,
    },
  ],
};
