// Single source of truth for brand colors used in inline styles
// (Tailwind utilities cover most cases; this is for Framer Motion + dynamic styles)

export const COLORS = {
  navy900: "#0b1a3a",
  navy800: "#0e254f",
  navy700: "#16284f",
  paper:   "#f7f7f2",
  ink:     "#0a0e1a",
  burgundy:    "#7a1f2b",
  burgundyDark:"#5c1721",
  cream:   "#ede7d3",
  blush:   "#b9526a",
  white:   "#ffffff",
};

// Legacy aliases (some components still use these names)
export const NAVY  = COLORS.navy900;
export const PAPER = COLORS.paper;
export const INK   = COLORS.ink;
export const ACCENT = COLORS.burgundy;
