import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
                display: ['Fraunces', ...defaultTheme.fontFamily.serif],
            },
            colors: {
                alabaster: '#FAF9F5',
                sand: '#F2EFE9',
                ink: '#021F18',
                jade: {
                    100: '#E9F5EE',
                    200: '#D3E8DA',
                    300: '#B5D4C1',
                    400: '#93BEA6',
                },
            },
        },
    },

    plugins: [forms],
};
