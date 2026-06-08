/** @type {import('tailwindcss').Config} */
export default {
    darkMode: "class",
    content: [
        "./index.html",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "rgb(var(--color-background) / <alpha-value>)",
                foreground: "rgb(var(--color-foreground) / <alpha-value>)",
                card: "rgb(var(--color-card) / <alpha-value>)",
                primary: "rgb(var(--color-primary) / <alpha-value>)",
                "primary-foreground": "rgb(var(--color-primary-foreground) / <alpha-value>)",
                secondary: "rgb(var(--color-secondary) / <alpha-value>)",
                muted: "rgb(var(--color-muted) / <alpha-value>)",
                accent: "rgb(var(--color-accent) / <alpha-value>)",
                border: "rgb(var(--color-border) / <alpha-value>)",
            },
        },
    },
    plugins: [],
};