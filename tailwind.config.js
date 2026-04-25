export default {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                muted: "var(--muted)",
                "muted-foreground": "var(--muted-foreground)",
                primary: "var(--primary)",
                "primary-foreground": "var(--primary-foreground)",
                secondary: "var(--secondary)",
                accent: "var(--accent)",
                border: "var(--border)",
                input: "var(--input)",
            },
            fontFamily: {
                body: ["var(--font-body)"],
                display: ["var(--font-display)"],
            },
            animation: {
                "fade-rise": "fade-rise 0.8s ease-out both",
                "fade-rise-delay": "fade-rise 0.8s ease-out 0.2s both",
                "fade-rise-delay-2": "fade-rise 0.8s ease-out 0.4s both",
            },
            keyframes: {
                "fade-rise": {
                    from: {
                        opacity: "0",
                        transform: "translateY(24px)",
                    },
                    to: {
                        opacity: "1",
                        transform: "translateY(0)",
                    },
                },
            },
        },
    },
    plugins: [],
};
