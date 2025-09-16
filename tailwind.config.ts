import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
	content: ["./index.html", "./src/**/*.{ts,tsx}"],
	theme: {
		extend: {
			colors: {
				primary: {
					DEFAULT: "#6366f1", // indigo-500
					foreground: "#ffffff",
				},
				secondary: {
					DEFAULT: "#3b82f6", // blue-500
					foreground: "#ffffff",
				},
			},
		},
	},
	plugins: [animate],
} satisfies Config;
