// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      backgroundSize: {
        'size-200': '200% 200%', // Makes the background twice as large
      },
      backgroundPosition: {
        'pos-0': '0% 0%', // Top-left
        'pos-100': '100% 100%', // Bottom-right
      },
      animation: {
        'gradient-shift': 'gradient-shift 3s ease infinite alternate', // Custom animation
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 0%' },
          '50%': { backgroundPosition: '100% 100%' },
        },
      },
    },
  },
  plugins: [],
}
