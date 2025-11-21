/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{html,ts}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#faf5ff',
                    100: '#f3e8ff',
                    500: '#a855f7',
                    600: '#9333ea',
                    700: '#7c3aed',
                    900: '#581c87',
                }
            }
        },
    },
    plugins: [],
}