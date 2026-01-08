/**
 * 黄金比（φ = 1.618...）に基づいたデザインシステム
 * 
 * 黄金比は自然界で見られる調和のとれた比率で、
 * UIデザインに適用することでより洗練された見た目を実現できます。
 */

// 基本単位（base unit）
const BASE = 8;

// 黄金比定数
const PHI = 1.618;

/**
 * 黄金比に基づいたスペーシングスケール
 * 各値は前の値に黄金比を乗じて計算
 */
export const GOLDEN_SPACING = {
  xs: BASE,                    // 8px
  sm: Math.round(BASE * PHI),  // 13px
  md: Math.round(BASE * PHI * PHI),  // 21px
  lg: Math.round(BASE * PHI * PHI * PHI),  // 34px
  xl: Math.round(BASE * PHI * PHI * PHI * PHI),  // 55px
  xxl: Math.round(BASE * PHI * PHI * PHI * PHI * PHI),  // 89px
} as const;

/**
 * タイポグラフィスケール
 * 見出しと本文のサイズ関係を黄金比で定義
 */
export const GOLDEN_TYPOGRAPHY = {
  // 本文
  body: 16,
  
  // 見出し
  caption: Math.round(16 / PHI),  // 10px
  small: Math.round(16 / PHI * PHI),  // 16px
  base: 16,
  lg: Math.round(16 * PHI),  // 26px
  xl: Math.round(16 * PHI * PHI),  // 42px
  xxl: Math.round(16 * PHI * PHI * PHI),  // 68px
} as const;

/**
 * コンポーネントサイズ
 * タッチターゲット最小48dpを基準に黄金比で定義
 */
export const GOLDEN_SIZES = {
  // タッチターゲット
  touchTarget: 48,
  
  // アイコンサイズ
  iconXs: 16,
  iconSm: Math.round(16 * PHI),  // 26px
  iconMd: 32,
  iconLg: Math.round(32 * PHI),  // 52px
  
  // ボタンサイズ
  buttonSm: 36,
  buttonMd: 48,
  buttonLg: Math.round(48 * PHI),  // 78px
  
  // カードサイズ
  cardMinHeight: Math.round(140 * PHI),  // 226px
  cardMaxHeight: Math.round(226 * PHI),  // 366px
} as const;

/**
 * レイアウト比率
 * コンテナの幅に対する高さの比率
 */
export const GOLDEN_RATIOS = {
  // 標準的な黄金比
  standard: 1 / PHI,  // 0.618
  
  // ワイドスクリーン
  wide: 1 / (PHI * PHI),  // 0.382
  
  // スクエア
  square: 1,
  
  // ポートレート
  portrait: PHI,  // 1.618
} as const;

/**
 * 黄金比に基づいたグリッドシステム
 * 12列グリッドを黄金比で分割
 */
export const GOLDEN_GRID = {
  // 12列グリッド
  full: 12,
  half: 6,
  third: 4,
  twoThirds: 8,
  
  // 黄金比に基づいた分割
  golden: Math.round(12 / PHI),  // 7.4 ≈ 7
  goldenSmall: Math.round(12 / (PHI * PHI)),  // 4.6 ≈ 5
} as const;

/**
 * 実用的なスペーシング値
 */
export const SPACING = {
  // 基本スペーシング
  0: 0,
  1: GOLDEN_SPACING.xs,      // 8px
  2: GOLDEN_SPACING.sm,      // 13px
  3: GOLDEN_SPACING.md,      // 21px
  4: GOLDEN_SPACING.lg,      // 34px
  5: GOLDEN_SPACING.xl,      // 55px
  6: GOLDEN_SPACING.xxl,     // 89px
} as const;

/**
 * 実用的なサイズ値
 */
export const SIZES = {
  // アイコン
  icon: {
    xs: GOLDEN_SIZES.iconXs,
    sm: GOLDEN_SIZES.iconSm,
    md: GOLDEN_SIZES.iconMd,
    lg: GOLDEN_SIZES.iconLg,
  },
  
  // ボタン
  button: {
    sm: GOLDEN_SIZES.buttonSm,
    md: GOLDEN_SIZES.buttonMd,
    lg: GOLDEN_SIZES.buttonLg,
  },
  
  // タッチターゲット
  touch: GOLDEN_SIZES.touchTarget,
} as const;

/**
 * 黄金比に基づいた角の丸み
 */
export const GOLDEN_RADIUS = {
  none: 0,
  sm: 4,
  md: 8,
  lg: Math.round(8 * PHI),  // 13px
  xl: Math.round(13 * PHI),  // 21px
  full: 9999,
} as const;

/**
 * 黄金比に基づいた影
 */
export const GOLDEN_SHADOWS = {
  none: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: Math.round(2 * PHI) },  // 3px
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 1,
  },
  md: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: Math.round(4 * PHI) },  // 6px
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 2,
  },
  lg: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: Math.round(8 * PHI) },  // 13px
    shadowOpacity: 0.16,
    shadowRadius: 13,
    elevation: 3,
  },
} as const;

/**
 * 黄金比に基づいたアニメーション時間
 */
export const GOLDEN_TIMING = {
  // 高速（ユーザーフィードバック）
  fast: 150,
  
  // 標準（トランジション）
  standard: Math.round(150 * PHI),  // 243ms
  
  // 低速（エンタンス）
  slow: Math.round(243 * PHI),  // 394ms
} as const;

export default {
  GOLDEN_SPACING,
  GOLDEN_TYPOGRAPHY,
  GOLDEN_SIZES,
  GOLDEN_RATIOS,
  GOLDEN_GRID,
  SPACING,
  SIZES,
  GOLDEN_RADIUS,
  GOLDEN_SHADOWS,
  GOLDEN_TIMING,
};
