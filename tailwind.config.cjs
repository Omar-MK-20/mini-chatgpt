/***** Tailwind config (CJS) *****/
/** @type {import('tailwindcss').Config} */
module.exports = {
	content: ["./index.html", "./src/**/*.{ts,tsx}"],
	theme: {
		extend: {
			colors: {
				primary: { DEFAULT: "#6366f1", foreground: "#ffffff" },
				secondary: { DEFAULT: "#3b82f6", foreground: "#ffffff" },
			},
		},
	},
	plugins: [require("tailwindcss-animate")],
};
