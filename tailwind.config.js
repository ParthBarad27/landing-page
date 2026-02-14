/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Primary Brand Colors */
        primary: {
          pink: '#FF9898',
          purple: '#8054FF',
        },
        
        /* Accent Colors */
        accent: {
          gold: '#FFC46C',
          green: '#28B446',
          blue: '#518EF8',
          twitter: '#03A9F4',
          red: '#F14336',
        },
        
        /* Dark Theme Colors */
        dark: {
          900: '#18181C',  // Primary background
          800: '#222228',  // Secondary background
          700: '#2D2D33',  // Tertiary background
          600: '#313139',  // Light background
          500: '#3B3B42',  // Border color
          400: '#494955',  // Hover state
          300: '#9E9E9E',  // Secondary text
          200: '#404047',  // Lighter border
        },
        
        /* Text Colors */
        text: {
          primary: '#FFFFFF',
          secondary: '#9E9E9E',
          muted: '#313139',
        },
      },
      
      backgroundColor: {
        'primary-dark': '#18181C',
        'secondary-dark': '#222228',
        'tertiary-dark': '#2D2D33',
        'card-dark': '#2D2D33',
        'card-light': '#313139',
        'input-dark': '#2D2D33',
        'hover-dark': '#3B3B42',
      },
      
      borderColor: {
        primary: '#3B3B42',
        light: '#404047',
        active: '#FF9898',
      },
      
      fontFamily: {
        sans: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
      },
      
      fontSize: {
        xs: ['12px', { lineHeight: '16px' }],
        sm: ['14px', { lineHeight: '20px' }],
        base: ['16px', { lineHeight: '24px' }],
        lg: ['18px', { lineHeight: '28px' }],
        xl: ['20px', { lineHeight: '32px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['32px', { lineHeight: '40px' }],
        '4xl': ['40px', { lineHeight: '48px' }],
        '5xl': ['48px', { lineHeight: '56px' }],
        '6xl': ['64px', { lineHeight: '80px' }],
      },
      
      backgroundImage: {
        /* Gradient Presets */
        'gradient-primary': 'linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)',
        'gradient-secondary': 'linear-gradient(135.66deg, #FF9898 14.73%, #8054FF 86.33%)',
        'gradient-primary-alt': 'linear-gradient(154.63deg, #FF9898 3.69%, #8054FF 67.86%)',
        'gradient-primary-radial': 'radial-gradient(782.08% 1388.98% at 31.82% -6.82%, #FF9898 0%, #8054FF 100%)',
        'gradient-dark': 'radial-gradient(1202.04% 1056.38% at 42.92% -7.08%, #494955 0%, #141414 100%)',
        'gradient-card': 'linear-gradient(170.45deg, #3D3D46 -17.62%, #222228 44.86%)',
        'gradient-overlay': 'linear-gradient(180deg, #18181C 0%, rgba(24, 24, 28, 0) 100%)',
        'gradient-dark-subtle': 'linear-gradient(92.51deg, #3D3D46 0%, #222228 100%)',
      },
      
      boxShadow: {
        'glow': '0 0 20px rgba(255, 152, 152, 0.2)',
        'glow-lg': '0 0 40px rgba(255, 152, 152, 0.3)',
        'glow-sm': '0 0 10px rgba(255, 152, 152, 0.1)',
        'card-hover': '0 8px 24px rgba(0, 0, 0, 0.3)',
        'card-active': '0 12px 40px rgba(255, 152, 152, 0.2)',
      },
      
      borderRadius: {
        'card': '20px',
        'button': '5px',
        'icon': '30px',
      },
      
      spacing: {
        'card': '24px',
        'section': '32px',
      },
      
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      
      animation: {
        'gradient': 'gradient 3s ease infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      
      keyframes: {
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 152, 152, 0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 152, 152, 0.4)' },
        },
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
