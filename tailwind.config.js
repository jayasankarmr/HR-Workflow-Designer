/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "on-tertiary-fixed": "#25005a",
        "on-primary-container": "#9ab5ff",
        "on-surface-variant": "#434652",
        "tertiary-container": "#5c00c9",
        "on-surface": "#191c1e",
        "surface-bright": "#f7f9fb",
        "primary": "#002d74",
        "error-container": "#ffdad6",
        "outline-variant": "#c3c6d4",
        "tertiary-fixed": "#eaddff",
        "error": "#ba1a1a",
        "on-error-container": "#93000a",
        "outline": "#737784",
        "surface-dim": "#d8dadc",
        "on-tertiary": "#ffffff",
        "on-primary": "#ffffff",
        "on-tertiary-container": "#c5a9ff",
        "on-secondary-fixed": "#0d1c2e",
        "primary-fixed-dim": "#b1c5ff",
        "on-secondary": "#ffffff",
        "surface-container-low": "#f2f4f6",
        "secondary": "#515f74",
        "inverse-primary": "#b1c5ff",
        "on-primary-fixed-variant": "#00419f",
        "inverse-on-surface": "#eff1f3",
        "background": "#f7f9fb",
        "secondary-fixed": "#d5e3fc",
        "on-background": "#191c1e",
        "surface-container-high": "#e6e8ea",
        "surface-tint": "#2b5ab9",
        "tertiary": "#400091",
        "surface-variant": "#e0e3e5",
        "surface-container-highest": "#e0e3e5",
        "on-secondary-fixed-variant": "#3a485b",
        "primary-container": "#0242a1",
        "primary-fixed": "#dae2ff",
        "surface-container-lowest": "#ffffff",
        "secondary-fixed-dim": "#b9c7df",
        "tertiary-fixed-dim": "#d2bbff",
        "on-secondary-container": "#57657a",
        "secondary-container": "#d5e3fc",
        "surface": "#f7f9fb",
        "on-tertiary-fixed-variant": "#5a00c6",
        "inverse-surface": "#2d3133",
        "surface-container": "#eceef0",
        "on-error": "#ffffff",
        "on-primary-fixed": "#001947",
        "node-success": "#16a34a",
        "node-warning": "#ea580c"
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
      fontFamily: {
        "headline": ["Manrope", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "label": ["Inter", "sans-serif"]
      },
      backgroundImage: {
        'canvas-grid': 'radial-gradient(circle at 1px 1px, var(--tw-colors-outline-variant) 1px, transparent 0)'
      }
    },
  },
  plugins: [],
}
