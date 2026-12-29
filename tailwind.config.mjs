/** @type {import('tailwindcss').Config} */

/*
 * Paleta y tipografías tomadas del Manual de Marca
 * "Centro Médico De La Planta" · Media Design · Octubre 2026
 *
 * Distribución orientativa de color:
 *   60% crema · 25% verde profundo · 10% oliva · 5% terracota
 */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // --- Cuatro colores del manual ---
        verde: '#173C31', // institucional · confianza
        crema: '#F4F2EF', // luz · aire · claridad
        oliva: '#68773E', // apoyo · naturaleza
        terracota: '#BB5401', // detalle · diferenciación

        // --- Tintes de apoyo (derivados, para contraste sobre verde) ---
        // #E4B19A está tomado del propio manual (numeración sobre fondo verde)
        'terracota-claro': '#E4B19A',
        'oliva-claro': '#A8B88A',

        // --- Variantes para TEXTO chico (solo accesibilidad) ---
        // Mismo tono, apenas más oscuro, para que las etiquetas en
        // cuerpo chico lleguen a 4.5:1 sobre crema. Los colores puros
        // de marca se siguen usando en fondos, íconos y gráficos.
        'oliva-texto': '#5E6C38',
        'terracota-texto': '#A84C01',

        // --- Neutros ---
        tinta: '#1A1A17',
        blanco: '#FFFFFF'
      },
      fontFamily: {
        // Cormorant Garamond → títulos
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        // Lexend Deca → subtítulos, textos y datos
        body: ['"Lexend Deca"', 'system-ui', 'sans-serif'],
        // Lumios Typewriter New → detalles breves.
        // Fuente comercial: en web se usa Courier Prime como sustituto.
        // Para reemplazarla, self-hostear Lumios y cambiar solo esta línea.
        mono: ['"Courier Prime"', 'ui-monospace', 'Menlo', 'monospace']
      },
      borderRadius: {
        marca: '14px',
        'marca-lg': '20px'
      },
      // Pasos de opacidad que Tailwind 3 no trae: sin esto, clases como
      // border-crema/22 no se generan y el borde sale casi blanco.
      opacity: { 12: '0.12', 18: '0.18', 22: '0.22', 28: '0.28', 72: '0.72' },
      maxWidth: {
        lectura: '62ch'
      }
    }
  },
  plugins: []
};
