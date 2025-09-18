/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: ["./src/**/*.{js,jsx,ts,tsx}"],
//   theme: {
//     extend: {
//       keyframes: {
//         glow: {
//           "0%, 100%": {
//             boxShadow:
//               "0 0 15px rgba(255,128,0,0.6), 0 0 30px rgba(255,105,180,0.4)",
//           },
//           "50%": {
//             boxShadow:
//               "0 0 25px rgba(255,128,0,0.9), 0 0 45px rgba(255,105,180,0.7)",
//           },
//         },
//       },
//       animation: {
//         glow: "glow 2s ease-in-out infinite",
//       },
//     },
//   },
//   plugins: [],
// };
// tailwind.config.js
// module.exports = {
//   theme: {
//     extend: {
//       keyframes: {
//         burgundyFlow: {
//           '0%': { backgroundPosition: '0% 50%' },
//           '50%': { backgroundPosition: '100% 50%' },
//           '100%': { backgroundPosition: '0% 50%' },
//         },
//       },
//       animation: {
//         burgundyFlow: 'burgundyFlow 8s ease-in-out infinite',
//       },
//     },
//   },
// }
