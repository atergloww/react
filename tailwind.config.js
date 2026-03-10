module.exports = {
  purge: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class', // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        primary: '#FF6633',
        primaryMuted: '#FCD5BA',
        secondary: '#70C05B',
        secondaryMuted: '#E5FFDE',
        onSurface: '#414141',
        onBackground: '#291E0F',
        background: '#F4F4F2',
        bgPage: '#FBF8EC',
        lightest: '#F3F2F1',
        light: '#BFBFBF',
        hard: '#8F8F8F',
        hardest: '#606060',
        onError: '#F2F2F2',
        error: '#D80000',
        errorMuted: '#FFC7C7',
        onSuccess: '#F2F2F2',
        success: '#008C49',
        info: '#1CB9FC',
        warning: '#FCA21C',
      },
      fontFamily: {
        main: ['Rubik-Regular', 'sans-serif'],
        bold: ['Rubik-Bold', 'sans-serif'],
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
}
