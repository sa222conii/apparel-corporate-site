# 株式会社f plus コーポレートサイト

アパレル企業のコーポレートサイトのサンプルページです。

## 🎨 デザインコンセプト

- **アパレル感 × IT最先端感**: 両方のバランスを取った洗練されたデザイン
- **ダークトーン**: 黒ベースで高級感と先進性を演出
- **大胆なアニメーション**: 大きめ・激しめ・スピード感のある動き
- **バイリンガル表記**: 日本語の下に英語を配置

## 📁 ファイル構成

```
apparel-corporate-site/
├── index.html              # TOPページ
├── recruit.html            # リクルートページ
├── css/
│   ├── style.css          # メインスタイル
│   ├── animations.css     # アニメーション定義
│   └── responsive.css     # レスポンシブ対応
├── js/
│   ├── main.js            # メインスクリプト
│   ├── logo-animation.js  # ロゴアニメーション
│   └── scroll-effects.js  # スクロールエフェクト
├── images/
│   ├── logo.png           # ロゴ画像
│   ├── hero.png           # ヒーロー画像
│   └── brand-hanne.png    # ブランド画像
└── README.md              # このファイル
```

## 🚀 使い方

1. ブラウザで `index.html` を開く
2. ローカルサーバーを使用する場合:
   ```bash
   # Python 3の場合
   python -m http.server 8000
   
   # Node.jsの場合
   npx http-server
   ```
3. ブラウザで `http://localhost:8000` にアクセス

## ✨ 主な機能

### TOPページ
- ロゴアニメーション（初回訪問時のみ）
- ヒーローセクション
- 企業ビジョン
- ブランド紹介（2ブランド）
- 事業内容紹介
- グループ会社紹介
- 会社概要
- お問い合わせリンク

### リクルートページ
- 採用職種紹介（4職種）
  - ディレクター
  - デザイナー
  - 生産管理
  - PR
- お問い合わせフォーム

## 📱 レスポンシブ対応

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px以上

## 🎬 アニメーション

- ロゴアニメーション（SVGパーツの組み合わせ）
- スクロールトリガーアニメーション（Intersection Observer API使用）
- ホバーエフェクト
- スムーススクロール
- パララックス効果

## 🛠 技術スタック

- **HTML5**: セマンティックマークアップ
- **CSS3**: Flexbox, Grid, CSS Variables, Animations
- **JavaScript (Vanilla)**: Intersection Observer API, DOM操作
- **Google Fonts**: Inter, Noto Sans JP, Outfit

## 🎯 ブラウザ対応

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## 📝 カスタマイズ

### カラーパレット
`css/style.css` の `:root` セクションで変更可能:

```css
:root {
    --color-black: #000000;
    --color-dark-gray: #1a1a1a;
    --color-charcoal: #2d2d2d;
    --color-white: #ffffff;
    --color-light-gray: #f5f5f5;
}
```

### アニメーション速度
`css/style.css` の `:root` セクションで変更可能:

```css
:root {
    --transition-fast: 0.3s ease;
    --transition-medium: 0.6s ease;
    --transition-slow: 1s ease;
}
```

## 📄 ライセンス

このサンプルページは株式会社f plusのコンペ提案用に作成されたものです。

---

**Created with ❤️ for f plus**
