# LinkedIn Post Format Editor

A free, open-source web tool to format your LinkedIn posts with **Bold**, *Italic*, <u>Underline</u>, ~~Strikethrough~~, bullet lists, and numbered lists  with a live LinkedIn-style preview.



<p align="center">
  <img src="README-images/lighthome.png" alt="Step1">
</p>

<p align="center">
  <img src="README-images/darkhome.png" alt="Step1">
</p>

## Features

- **Unicode-based formatting** — Uses Mathematical Alphanumeric Unicode characters to create bold, italic, bold-italic, underline, and strikethrough text that renders natively on LinkedIn
- **Live preview** — See exactly how your post will look on LinkedIn, with toggleable Desktop and Mobile views
- **Bullet & Numbered lists** — Format lists with a single click
- **Copy to clipboard** — One-click copy with visual feedback
- **Real-time character count**
- **No sign-up required** — 100% free, works entirely in your browser
- **No external dependencies** — Built with Next.js, React, and Tailwind CSS only

## How It Works

LinkedIn does not support rich HTML formatting in posts. This tool works by converting selected text into Unicode characters from the Mathematical Alphanumeric Symbols block:

| Style | Unicode Range | Example |
|-------|--------------|---------|
| **Bold** | U+1D400–U+1D433, U+1D7CE–U+1D7D7 | `𝐁𝐨𝐥𝐝` |
| *Italic* | U+1D434–U+1D467 | `𝐼𝑡𝑎𝑙𝑖𝑐` |
| ***Bold Italic*** | U+1D468–U+1D49B | `𝑩𝒐𝒍𝒅 𝑰𝒕𝒂𝒍𝒊𝒄` |
| <u>Underline</u> | U+0332 (combining low line) | `U̲n̲d̲e̲r̲l̲i̲n̲e̲` |
| ~~Strikethrough~~ | U+0336 (combining long stroke overlay) | `S̶t̶r̶i̶k̶e̶t̶h̶r̶o̶u̶g̶h̶` |

Simply type your text, select the portion you want to format, and click the corresponding style button. The formatted text is immediately available to copy and paste into LinkedIn.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx               # Root layout with SEO metadata
│   ├── page.tsx                 # Main page (editor + preview + SEO content)
│   └── globals.css              # Tailwind configuration
├── components/
│   ├── TextEditor.tsx           # Text editor with toolbar integration
│   ├── FormatToolbar.tsx        # Bold / Italic / Underline / etc. buttons
│   ├── LinkedInPreview.tsx      # Preview panel with view toggle
│   ├── LinkedInPostCard.tsx     # Simulated LinkedIn post card
│   └── ViewToggle.tsx           # Desktop / Mobile view switcher
└── lib/
    └── unicodeFormatter.ts      # Unicode conversion engine
```

---

### 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author / Autor

**Diego Ivan Perea Montealegre**

- GitHub: [@diegoperea20](https://github.com/diegoperea20)

---

Created by [Diego Ivan Perea Montealegre](https://github.com/diegoperea20)