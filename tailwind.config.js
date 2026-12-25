/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /*
         * Official palette using rgb(var(--rgb-*) / <alpha-value>) so ALL Tailwind v3
         * opacity utilities (e.g. text-white/85, bg-slate/95, border-wood/40) compile
         * to valid CSS and never fall back to inherited dark body text.
         */
        slate: 'rgb(var(--rgb-slate) / <alpha-value>)',
        navy: 'rgb(var(--rgb-navy) / <alpha-value>)',
        cream: {
          DEFAULT: 'rgb(var(--rgb-cream) / <alpha-value>)',
          soft: 'rgb(var(--rgb-cream-soft) / <alpha-value>)',
          muted: 'rgb(var(--rgb-cream-muted) / <alpha-value>)',
        },
        coffee: {
          DEFAULT: 'rgb(var(--rgb-coffee) / <alpha-value>)',
          muted: 'rgb(var(--rgb-coffee-muted) / <alpha-value>)',
        },
        brick: {
          DEFAULT: 'rgb(var(--rgb-brick) / <alpha-value>)',
          hover: 'rgb(var(--rgb-brick-hover) / <alpha-value>)',
        },
        wood: {
          DEFAULT: 'rgb(var(--rgb-wood) / <alpha-value>)',
          hairline: 'rgb(var(--rgb-wood-hairline) / <alpha-value>)',
        },
        amber: 'rgb(var(--rgb-amber) / <alpha-value>)',

        /* Legacy token aliases mapped cleanly */
        linen: 'rgb(var(--rgb-cream) / <alpha-value>)',
        alabaster: 'rgb(var(--rgb-cream-soft) / <alpha-value>)',
        oat: 'rgb(var(--rgb-wood-hairline) / <alpha-value>)',
        sand: 'rgb(var(--rgb-cream-muted) / <alpha-value>)',
        charcoal: 'rgb(var(--rgb-slate) / <alpha-value>)',
        espresso: 'rgb(var(--rgb-navy) / <alpha-value>)',
        amberwarm: 'rgb(var(--rgb-amber) / <alpha-value>)',
        ink: 'rgb(var(--rgb-coffee) / <alpha-value>)',
        taupe: 'rgb(var(--rgb-coffee-muted) / <alpha-value>)',

        /* Functional */
        veg: 'rgb(var(--rgb-veg) / <alpha-value>)',
        nonveg: 'rgb(var(--rgb-nonveg) / <alpha-value>)',
        whatsapp: 'rgb(var(--rgb-whatsapp) / <alpha-value>)',
      },
      fontFamily: {
        /* Existing fonts preserved unchanged */
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        btn: '6px',
        frame: '8px',
        card: '10px',
      },
      boxShadow: {
        warm: '0 10px 26px -12px rgba(59, 29, 20, 0.2)',
        header: '0 4px 18px -8px rgba(59, 29, 20, 0.16)',
      },
      transitionDuration: {
        gentle: '200ms',
      },
      maxWidth: {
        container: '1240px',
      },
    },
  },
  plugins: [],
};
