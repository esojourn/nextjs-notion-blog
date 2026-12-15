// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')

// 与 cn1 的 --primary (500) 和浅色 / 深色 --second (50 / 950) 保持一致。
// 小字号文字在浅色背景上用 600，在深色背景上用 400。
const primary = {
  50: '#e7f8ff',
  100: '#cef1f9',
  200: '#a3e4f0',
  300: '#71d0e3',
  400: '#38b1ca',
  500: '#1d93ab',
  600: '#137489',
  700: '#105c6d',
  800: '#104a58',
  900: '#163a43',
  950: '#1b262a',
}

const gray = {
  50: '#fafafa',
  100: '#f3f3f3',
  200: '#dedede',
  300: '#bbbbbb',
  400: '#a0a0a0',
  500: '#686868',
  600: '#555555',
  700: '#494949',
  800: '#303030',
  900: '#1e1e1e',
  950: '#151515',
}

// Typography 默认使用内置灰阶，文章内容需要显式跟随站点配色。
function proseColors(dark) {
  const body = dark ? gray[300] : gray[800]
  const heading = dark ? gray[100] : gray[900]
  const muted = dark ? gray[400] : gray[500]
  const border = dark ? gray[700] : gray[200]

  return {
    '--tw-prose-body': body,
    '--tw-prose-headings': heading,
    '--tw-prose-bold': heading,
    '--tw-prose-links': dark ? primary[400] : primary[600],
    '--tw-prose-code': dark ? primary[300] : primary[700],
    '--tw-prose-quotes': body,
    '--tw-prose-quote-borders': primary[500],
    '--tw-prose-bullets': primary[500],
    '--tw-prose-counters': muted,
    '--tw-prose-captions': muted,
    '--tw-prose-hr': border,
    '--tw-prose-th-borders': border,
    '--tw-prose-td-borders': border,
    '--tw-prose-pre-bg': gray[900],
    '--tw-prose-pre-code': gray[100],
    'a:hover': { color: dark ? primary[300] : primary[700] },
  }
}

/** @type {import("tailwindcss/types").Config } */
module.exports = {
  content: [
    './node_modules/pliny/**/*.js',
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './data/**/*.mdx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      lineHeight: {
        11: '2.75rem',
        12: '3rem',
        13: '3.25rem',
        14: '3.5rem',
      },
      fontFamily: {
        sans: ['var(--font-space-grotesk)', ...fontFamily.sans],
      },
      colors: {
        primary,
        gray,
      },
      zIndex: {
        60: '60',
        70: '70',
        80: '80',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            ...proseColors(false),
            'h1,h2': {
              fontWeight: '700',
              letterSpacing: theme('letterSpacing.tight'),
            },
            h3: {
              fontWeight: '600',
            },
          },
        },
        invert: {
          css: proseColors(true),
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
