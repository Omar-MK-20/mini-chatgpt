## Mini ChatGPT (React + TypeScript + Vite)

A lightweight, client‑side chat UI that calls the Puter.js AI API to simulate a mini ChatGPT experience. It renders Markdown (including fenced code blocks with syntax highlighting), persists chat locally, and vibe coding with Cursor AI.

This project is for educational purposes only.

### Key Technologies Used
- Frontend: React 19, TypeScript, Vite 7, Tailwind CSS v4
- UI/UX: Radix UI Avatar, Lucide Icons, `tailwindcss-animate`
- Markdown & Code: `react-markdown`, `remark-gfm`, `react-syntax-highlighter`
- Utilities: `clsx`, `class-variance-authority`, `tailwind-merge`

AI provider via script tag (Puter.js): see [docs.puter.com](https://docs.puter.com/).

### Architecture Overview
- State Management: Local React state (no external store)
- Backend: None — AI access via the global `puter` object injected by a script tag
- Database: None (localStorage for session persistence)
- API Interaction: Puter.js `puter.ai.chat()` (global)

### Project Structure
```text
mini-chatgpt/
├── index.html                     # App entry HTML (loads Puter.js script)
├── README.md
├── package.json
├── vite.config.ts                 # Vite configuration
├── tailwind.config.ts             # Tailwind v4 config
├── tailwind.config.cjs            # (kept for compatibility)
├── postcss.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── public/
│   └── vite.svg
├── src/
│   ├── main.tsx                   # React root
│   ├── App.tsx                    # App shell
│   ├── index.css                  # Tailwind import and base styles
│   ├── assets/
│   │   └── react.svg
│   ├── components/
│   │   ├── chat/
│   │   │   └── ChatApp.tsx        # Chat screen logic & layout
│   │   └── ui/
│   │       ├── MessageItem.tsx    # Message bubble (Markdown + code)
│   │       ├── LoadingBubble.tsx  # Sending indicator
│   │       ├── avatar.tsx         # Radix Avatar wrapper
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       └── textarea.tsx
│   ├── lib/
│   │   ├── helpers.ts             # e.g., time formatting
│   │   └── utils.ts
│   ├── types/
│   │   ├── chat.ts                # Chat/AI types
│   │   ├── modules.d.ts           # Ambient types for 3rd‑party modules
│   │   └── puter.d.ts (optional)  # Ambient type for global `puter`
│   └── vite-env.d.ts
└── dist/                          # Production build output
```

### Current Features
- Chat UI
  - User and assistant message bubbles with avatars
  - Auto‑scroll to latest message
  - Clear chat button
  - Loading bubble while waiting for AI
- Markdown & Code Rendering
  - Headings, lists, links, emphasis via GFM
  - Fenced code blocks with syntax highlighting (Prism `oneDark`)
  - Inline code styling
- Persistence
  - Session saved to `localStorage` (messages and metadata)
  - Fully client‑side; no backend required

### Getting Started
Prerequisites
- Node.js (LTS recommended)
- npm (bundled with Node)

Installation
```bash
git clone <your-repo-url>
cd mini-chatgpt
npm install
```

Run the development server
```bash
npm run dev
```

Build for production
```bash
npm run build
```

Preview production build
```bash
npm run preview
```

### Environment & Configuration
- Puter.js: The global `puter` object is injected by a script tag in `index.html`:
  ```html
  <script src="https://js.puter.com/v2/"></script>
  ```
  Docs: [docs.puter.com](https://docs.puter.com/)

- TypeScript global for `puter` (optional, to silence TS error):
  ```ts
  // src/types/puter.d.ts
  declare const puter: any;
  ```

- Theme/Mode: Tailwind CSS; no dark mode switch by default.
- Storage: Chat sessions are persisted in `localStorage` under the key `mini-chatgpt-session`.

### API Integration (Puter.js AI)
- Base: `puter.ai`
- Chat method:
  ```ts
  // messages: Array<{ id: string; role: "user" | "assistant"; content: string; timestamp: number }>
  const resp = await puter.ai.chat(messages);
  const aiText = resp.message.content;
  ```
  For full capabilities (streaming, models, images, etc.), see the official docs: [docs.puter.com](https://docs.puter.com/).

### Roadmap & Future Features
- Streaming responses with partial rendering
- Message edit and regenerate features
- Theming (dark/light) and font size controls
- Export/import chats (JSON)

### Available Scripts
- `npm run dev` — Start development server
- `npm run build` — Create production build
- `npm run preview` — Preview production build
- `npm run lint` — Run ESLint

### Contributing
Issues and PRs are welcome. For major changes, please open an issue first to discuss what you would like to change.

### License
MIT. This project is for educational purposes only.

### Acknowledgments
- Puter.js team — excellent client‑side AI and cloud APIs. Docs: [docs.puter.com](https://docs.puter.com/)
- Built with vibe codeing using the Cursor AI IDE
