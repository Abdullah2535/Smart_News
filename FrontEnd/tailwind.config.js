/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. The Content Array: This is critical for Angular!
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      // 2. Your Custom Material Design 3 Colors
      colors: {
        "surface-container-low": "#eef5f7",
        "secondary-fixed": "#dde4e6",
        "on-secondary-fixed": "#161d1f",
        "on-primary-fixed": "#00201c",
        "primary-fixed-dim": "#66d9ca",
        "on-error": "#ffffff",
        "surface-container-highest": "#dde4e6",
        "error": "#ba1a1a",
        "tertiary-fixed": "#ffdbd0",
        "tertiary-fixed-dim": "#ffb59e",
        "tertiary": "#97472d",
        "surface": "#f4fafd",
        "primary-fixed": "#84f6e6",
        "inverse-on-surface": "#ebf2f4",
        "surface-container-lowest": "#ffffff",
        "background": "#f4fafd",
        "surface-container": "#e8eff1",
        "error-container": "#ffdad6",
        "on-tertiary-fixed-variant": "#793018",
        "on-secondary": "#ffffff",
        "on-primary-container": "#00423c",
        "on-tertiary-fixed": "#3a0b00",
        "on-primary-fixed-variant": "#005049",
        "primary-container": "#3eb6a8",
        "on-tertiary-container": "#68240d",
        "on-surface-variant": "#3d4947",
        "on-background": "#161d1f",
        "on-secondary-container": "#5d6466",
        "surface-dim": "#d4dbdd",
        "secondary-fixed-dim": "#c1c8ca",
        "on-tertiary": "#ffffff",
        "primary": "#006a61",
        "surface-bright": "#f4fafd",
        "outline": "#6d7a77",
        "on-error-container": "#93000a",
        "inverse-surface": "#2b3234",
        "surface-variant": "#dde4e6",
        "surface-tint": "#006a61",
        "secondary": "#586062",
        "surface-container-high": "#e2e9ec",
        "on-surface": "#161d1f",
        "outline-variant": "#bcc9c6",
        "tertiary-container": "#ed8a6b",
        "on-secondary-fixed-variant": "#41484a",
        "inverse-primary": "#66d9ca",
        "secondary-container": "#dae1e3",
        "on-primary": "#ffffff"
      },
      // 3. Your Custom Fonts
      fontFamily: {
        "headline": ["Plus Jakarta Sans", "sans-serif"],
        "body": ["Work Sans", "sans-serif"],
        "label": ["Work Sans", "sans-serif"]
      },
      // 4. Custom Rounded Corners
      borderRadius: {
        "DEFAULT": "1rem", 
        "lg": "2rem", 
        "xl": "3rem", 
        "full": "9999px"
      },
    },
  },
  plugins: [
    // If you plan to use forms or container queries in Angular, you would require them here:
    // require('@tailwindcss/forms'),
    // require('@tailwindcss/container-queries')
  ],
}