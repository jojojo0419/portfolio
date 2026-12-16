export type ThemeKey = "dost11-light" | "dost11-dark";

export type TokenSwatch = {
  token: string;
  role: string;
  value: string;
  textOnColor?: string;
};

export type CodeLine = {
  prop?: string;
  val?: string;
  swatch?: string;
  raw?: string;
};

export const THEME_DATA: Record<
  ThemeKey,
  {
    label: string;
    colorScheme: "light" | "dark";
    surfaces: TokenSwatch[];
    semantic: TokenSwatch[];
    codeLines: CodeLine[];
    skeleton: { base: string; highlight: string };
    transcriptHighlight: { bg: string; border: string; text: string };
    statusOpacity: string;
  }
> = {
  "dost11-light": {
    label: "Light",
    colorScheme: "light",
    surfaces: [
      { token: "--color-base-100", role: "Canvas", value: "oklch(98% 0 0)", textOnColor: "oklch(0% 0 0)" },
      { token: "--color-base-200", role: "Surface", value: "oklch(97% 0 0)", textOnColor: "oklch(0% 0 0)" },
      { token: "--color-base-300", role: "Raised / Recessed", value: "oklch(94% 0 0)", textOnColor: "oklch(0% 0 0)" },
      { token: "--color-base-content", role: "Ink", value: "oklch(0% 0 0)", textOnColor: "oklch(98% 0 0)" },
    ],
    semantic: [
      {
        token: "primary",
        role: "CTA / Active",
        value: "oklch(0.497 0.282 284.81)",
        textOnColor: "oklch(0.9807 0.0169 325.7)",
      },
      {
        token: "secondary",
        role: "AI / Accent action",
        value: "oklch(0.6798 0.2123 304.77)",
        textOnColor: "oklch(0.9807 0.0169 325.7)",
      },
      {
        token: "accent",
        role: "Emphasis",
        value: "oklch(0.2939 0.1542 277.11)",
        textOnColor: "oklch(0.9807 0.0169 325.7)",
      },
      {
        token: "neutral",
        role: "Borders / Outline",
        value: "oklch(0.8973 0.0037 113.46)",
        textOnColor: "oklch(0.2162 0.0148 275.524)",
      },
      {
        token: "info",
        role: "Info",
        value: "oklch(60.72% 0.227 252.05)",
        textOnColor: "oklch(98% 0 0)",
      },
      {
        token: "success",
        role: "Done",
        value: "oklch(0.7784 0.1884 156.11)",
        textOnColor: "oklch(17.144% 0.053 156.11)",
      },
      {
        token: "warning",
        role: "Caution",
        value: "oklch(0.8652 0.1768 90.38)",
        textOnColor: "oklch(18.202% 0.042 90.38)",
      },
      {
        token: "error",
        role: "Alert",
        value: "oklch(0.63 0.255 29.359)",
        textOnColor: "oklch(97% 0 0)",
      },
    ],
    codeLines: [
      { raw: '@plugin "daisyui/theme" {' },
      { prop: "name", val: '"light"' },
      { prop: "default", val: "true" },
      { prop: "color-scheme", val: "light" },
      { prop: "--color-base-100", val: "oklch(98% 0 0)", swatch: "oklch(98% 0 0)" },
      { prop: "--color-base-200", val: "oklch(97% 0 0)", swatch: "oklch(97% 0 0)" },
      { prop: "--color-base-300", val: "oklch(94% 0 0)", swatch: "oklch(94% 0 0)" },
      { prop: "--color-base-content", val: "oklch(0% 0 0)", swatch: "oklch(0% 0 0)" },
      { prop: "--color-primary", val: "oklch(0.497 0.282 284.81)", swatch: "oklch(0.497 0.282 284.81)" },
      { prop: "--color-primary-content", val: "oklch(0.9807 0.0169 325.7)", swatch: "oklch(0.9807 0.0169 325.7)" },
      { prop: "--color-secondary", val: "oklch(0.6798 0.2123 304.77)", swatch: "oklch(0.6798 0.2123 304.77)" },
      { prop: "--color-accent", val: "oklch(0.2939 0.1542 277.11)", swatch: "oklch(0.2939 0.1542 277.11)" },
      { prop: "--color-neutral", val: "oklch(0.8973 0.0037 113.46)", swatch: "oklch(0.8973 0.0037 113.46)" },
      { prop: "--color-info", val: "oklch(60.72% 0.227 252.05)", swatch: "oklch(60.72% 0.227 252.05)" },
      { prop: "--color-success", val: "oklch(0.7784 0.1884 156.11)", swatch: "oklch(0.7784 0.1884 156.11)" },
      { prop: "--color-warning", val: "oklch(0.8652 0.1768 90.38)", swatch: "oklch(0.8652 0.1768 90.38)" },
      { prop: "--color-error", val: "oklch(0.63 0.255 29.359)", swatch: "oklch(0.63 0.255 29.359)" },
      { prop: "--radius-selector", val: "1rem" },
      { prop: "--radius-field", val: "0.8rem" },
      { prop: "--radius-box", val: "1rem" },
      { prop: "--depth", val: "1" },
      { raw: "}" },
    ],
    skeleton: {
      base: "oklch(92% 0 0)",
      highlight: "oklch(96% 0 0)",
    },
    transcriptHighlight: {
      bg: "#b7fdff",
      border: "#9bd7da",
      text: "#151515",
    },
    statusOpacity: "20%",
  },
  "dost11-dark": {
    label: "Dark",
    colorScheme: "dark",
    surfaces: [
      {
        token: "--color-base-100",
        role: "Canvas",
        value: "oklch(30.82% 0.022 277.5)",
        textOnColor: "oklch(97.75% 0.007 106.5)",
      },
      {
        token: "--color-base-200",
        role: "Surface",
        value: "oklch(25.81% 0.02 277.5)",
        textOnColor: "oklch(97.75% 0.007 106.5)",
      },
      {
        token: "--color-base-300",
        role: "Raised / Recessed",
        value: "oklch(23.79% 0.019 277.5)",
        textOnColor: "oklch(97.75% 0.007 106.5)",
      },
      {
        token: "--color-base-content",
        role: "Ink",
        value: "oklch(97.75% 0.007 106.5)",
        textOnColor: "oklch(23.79% 0.019 277.5)",
      },
    ],
    semantic: [
      {
        token: "primary",
        role: "CTA / Active",
        value: "oklch(0.5412 0.262 287.71)",
        textOnColor: "oklch(0.9485 0.029 301.883)",
      },
      {
        token: "secondary",
        role: "AI / Accent action",
        value: "oklch(0.6786 0.1978 300.41)",
        textOnColor: "oklch(0.9485 0.029 301.883)",
      },
      {
        token: "accent",
        role: "Emphasis",
        value: "oklch(0.8253 0.0804 279.03)",
        textOnColor: "oklch(0.15 0.029 301.883)",
      },
      {
        token: "neutral",
        role: "Borders / Outline",
        value: "oklch(0.3481 0.0202 275.524)",
        textOnColor: "oklch(87.889% 0.006 275.524)",
      },
      {
        token: "info",
        role: "Info",
        value: "oklch(58% 0.11 250)",
        textOnColor: "oklch(95% 0 0)",
      },
      {
        token: "success",
        role: "Done",
        value: "oklch(0.7784 0.1884 156.11)",
        textOnColor: "oklch(95% 0 0)",
      },
      {
        token: "warning",
        role: "Caution",
        value: "oklch(0.8652 0.1768 90.38)",
        textOnColor: "oklch(20% 0.02 75)",
      },
      {
        token: "error",
        role: "Alert",
        value: "oklch(55% 0.16 25)",
        textOnColor: "oklch(95% 0 0)",
      },
    ],
    codeLines: [
      { raw: '@plugin "daisyui/theme" {' },
      { prop: "name", val: '"dark"' },
      { prop: "prefersdark", val: "true" },
      { prop: "color-scheme", val: "dark" },
      { prop: "--color-base-100", val: "oklch(30.822% 0.022 277.508)", swatch: "oklch(30.822% 0.022 277.508)" },
      { prop: "--color-base-200", val: "oklch(25.805% 0.02 277.508)", swatch: "oklch(25.805% 0.02 277.508)" },
      { prop: "--color-base-300", val: "oklch(23.787% 0.019 277.508)", swatch: "oklch(23.787% 0.019 277.508)" },
      { prop: "--color-base-content", val: "oklch(97.747% 0.007 106.545)", swatch: "oklch(97.747% 0.007 106.545)" },
      { prop: "--color-primary", val: "oklch(0.5412 0.262 287.71)", swatch: "oklch(0.5412 0.262 287.71)" },
      { prop: "--color-primary-content", val: "oklch(0.9485 0.029 301.883)", swatch: "oklch(0.9485 0.029 301.883)" },
      { prop: "--color-secondary", val: "oklch(0.6786 0.1978 300.41)", swatch: "oklch(0.6786 0.1978 300.41)" },
      { prop: "--color-accent", val: "oklch(0.8253 0.0804 279.03)", swatch: "oklch(0.8253 0.0804 279.03)" },
      { prop: "--color-neutral", val: "oklch(0.3481 0.0202 275.524)", swatch: "oklch(0.3481 0.0202 275.524)" },
      { prop: "--color-info", val: "oklch(58% 0.11 250)", swatch: "oklch(58% 0.11 250)" },
      { prop: "--color-success", val: "oklch(0.7784 0.1884 156.11)", swatch: "oklch(0.7784 0.1884 156.11)" },
      { prop: "--color-warning", val: "oklch(0.8652 0.1768 90.38)", swatch: "oklch(0.8652 0.1768 90.38)" },
      { prop: "--color-error", val: "oklch(55% 0.16 25)", swatch: "oklch(55% 0.16 25)" },
      { prop: "--radius-selector", val: "1rem" },
      { prop: "--radius-field", val: "0.5rem" },
      { prop: "--radius-box", val: "1rem" },
      { prop: "--depth", val: "0" },
      { raw: "}" },
    ],
    skeleton: {
      base: "oklch(28% 0.02 277)",
      highlight: "oklch(35% 0.02 277)",
    },
    transcriptHighlight: {
      bg: "#004547",
      border: "#2b6e70",
      text: "#f2f4f8",
    },
    statusOpacity: "80%",
  },
};
