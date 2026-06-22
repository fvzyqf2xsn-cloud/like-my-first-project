import type { Config } from "tailwindcss";

/**
 * GroomOS design tokens — blush edition.
 *
 * Principles:
 *  - One warm neutral base (cream canvas, warm near-black ink).
 *  - ONE accent (rose) reserved for primary actions, focus and the "OS" mark.
 *  - Blush is the soft secondary tint; cream carries the surfaces.
 *  - 4px spacing rhythm, deliberate type scale, soft elevation, single radius family.
 *
 *  Brand anchors:  rose #C9756B · blush #E8A8A0 · cream #FCF6F4
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    // Replace Tailwind's default palette entirely so stray blues/greys can't leak in.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      white: "#FFFFFF",
      black: "#000000",

      // Warm cream base — the only neutrals in the system.
      canvas: "#FCF6F4", // app background (cream)
      surface: "#FFFFFF", // cards / raised surfaces
      "surface-sunken": "#F7EBE7", // wells, table zebra, soft blush wash

      ink: {
        DEFAULT: "#2B201E", // primary text (warm near-black)
        muted: "#7A6360", // secondary text
        subtle: "#A98F8A", // tertiary / placeholder
        inverse: "#FCF6F4", // text on accent / dark
      },

      border: {
        DEFAULT: "#F0E0DB", // hairline 1px borders
        strong: "#E4CDC6", // emphasized dividers, input borders
      },

      // ONE accent — rose. Used for primary actions, focus + the "OS" mark.
      accent: {
        50: "#FBEEEC",
        100: "#F7DED9",
        200: "#EFC4BD",
        300: "#E8A8A0", // blush
        400: "#DA8C82",
        500: "#C9756B", // primary rose
        600: "#B05A50",
        700: "#8F463E",
        DEFAULT: "#C9756B",
      },

      // Blush alias for soft fills/illustration tints.
      blush: {
        DEFAULT: "#E8A8A0",
        soft: "#F6DAD5",
      },

      // Functional states — quiet, desaturated, never decorative.
      success: { DEFAULT: "#4F8A6B", soft: "#EAF3EE" },
      warning: { DEFAULT: "#B5832E", soft: "#FAF1DE" },
      danger: { DEFAULT: "#C0544A", soft: "#FBEAE8" },
    },

    borderColor: {
      DEFAULT: "#F0E0DB",
      strong: "#E4CDC6",
      transparent: "transparent",
      accent: "#C9756B",
      ink: "#2B201E",
    },

    // 4px-based spacing rhythm.
    spacing: {
      px: "1px",
      0: "0px",
      0.5: "2px",
      1: "4px",
      1.5: "6px",
      2: "8px",
      2.5: "10px",
      3: "12px",
      4: "16px",
      5: "20px",
      6: "24px",
      7: "28px",
      8: "32px",
      10: "40px",
      12: "48px",
      14: "56px",
      16: "64px",
      20: "80px",
      24: "96px",
      32: "128px",
    },

    fontFamily: {
      sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
    },

    // Deliberate type scale: 12 / 14 / 16 / 20 / 28 / 40 / 56.
    fontSize: {
      xs: ["12px", { lineHeight: "16px", letterSpacing: "0" }],
      sm: ["14px", { lineHeight: "20px", letterSpacing: "0" }],
      base: ["16px", { lineHeight: "24px", letterSpacing: "0" }],
      lg: ["20px", { lineHeight: "28px", letterSpacing: "-0.01em" }],
      xl: ["28px", { lineHeight: "34px", letterSpacing: "-0.02em" }],
      "2xl": ["40px", { lineHeight: "44px", letterSpacing: "-0.025em" }],
      "3xl": ["56px", { lineHeight: "60px", letterSpacing: "-0.03em" }],
    },

    fontWeight: {
      normal: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
    },

    borderRadius: {
      none: "0",
      sm: "6px",
      DEFAULT: "8px",
      md: "8px",
      lg: "10px",
      xl: "12px",
      "2xl": "20px",
      "3xl": "28px",
      full: "9999px",
    },

    boxShadow: {
      none: "none",
      // Soft, low-spread elevation only — warm-tinted, no heavy drop shadows.
      xs: "0 1px 1px rgba(43, 32, 30, 0.03)",
      sm: "0 1px 2px rgba(43, 32, 30, 0.05), 0 1px 1px rgba(43, 32, 30, 0.03)",
      card: "0 1px 2px rgba(43, 32, 30, 0.04), 0 2px 8px rgba(176, 90, 80, 0.05)",
      md: "0 4px 14px rgba(176, 90, 80, 0.08), 0 1px 3px rgba(43, 32, 30, 0.04)",
      lg: "0 16px 40px rgba(176, 90, 80, 0.14), 0 2px 8px rgba(43, 32, 30, 0.05)",
      // Rose focus ring.
      focus: "0 0 0 3px rgba(201, 117, 107, 0.20)",
    },

    extend: {
      fontFeatureSettings: {
        tabular: '"tnum", "lnum"',
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        fast: "150ms",
        normal: "200ms",
      },
      backgroundImage: {
        "blush-wash":
          "radial-gradient(120% 120% at 80% 0%, #FBEEEC 0%, #FCF6F4 55%)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "wag": {
          "0%, 100%": { transform: "rotate(-6deg)" },
          "50%": { transform: "rotate(8deg)" },
        },
        "float-soft": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 200ms cubic-bezier(0.22, 1, 0.36, 1)",
        "fade-up": "fade-up 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        "wag": "wag 1.6s ease-in-out infinite",
        "float-soft": "float-soft 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
