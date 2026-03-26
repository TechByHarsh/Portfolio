/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Playfair Display'", 'Georgia', 'serif'],
        sans:  ["'Inter'", 'sans-serif'],
      },
      colors: {
        /* ── Vintage paper palette ─────────────────── */
        paper:   '#F8F5F0',   /* page background — warm parchment  */
        edge:    '#E5DCD3',   /* page edge, borders, inner shadows  */
        card:    '#FFFFFF',   /* elevated cards / sections          */
        ink:     '#2B2B2B',   /* body / paragraph text              */
        heading: '#3E2C23',   /* primary headings — dark brown      */
        sub:     '#6B4F3A',   /* secondary / caption text           */
        gold:    '#C8A97E',   /* accent line / highlight            */
        gilded:  '#D6B98C',   /* hover accent / subtle emphasis     */
      },
    },
  },
  plugins: [],
}
