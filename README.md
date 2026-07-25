# 🌸 Letter Bloom

> *where words find their wings*

**Letter Bloom** is a digital letter-writing app that brings back the feeling of sending a real, handmade letter — with custom paper, your own handwriting, stickers, stamps, photos — sealed with a timer and delivered privately to someone's email.

---

## ✨ Features

- 📄 **20 Paper Types** — Cream, Parchment, Vintage, Coffee-stained, Burnt, Blush, Rose, Lavender, Sage, Midnight, Lip Stain, Crumpled, Lined, Watercolor, Sepia, Floral, Kraft, White, Golden, Galaxy
- ✒️ **Handwriting Mode** — Draw on the letter with pen, brush, or eraser. Works with mouse and touch screen
- 🌸 **8 Sticker Packs** — Botanicals, Vintage, Dreamland, Stamps, Words, Cozy Bears, Study Aesthetic, Fashion
- 📸 **Media** — Drag and drop photos and videos onto your letter
- 🖋️ **Font Selection** — IM Fell English, Cormorant, Homemade Apple, Sacramento, Georgia
- ⏳ **Timer-Sealed Letters** — Set a timer from 1 hour to 5 years. Letter cannot be opened until then
- 🔒 **True Privacy** — Once sent, sender cannot view, edit, or delete the letter
- 📧 **Email Delivery** — Type recipient's email directly in the app, no link-sharing needed
- 🛡️ **End-to-End Encrypted** — Letters remain safe even if the app is uninstalled

---

## 🗂️ Project Structure

```
letter-bloom/
├── index.html          ← Main app entry point
├── README.md
├── css/
│   ├── main.css        ← CSS variables, shared styles, modal, animations
│   ├── auth.css        ← Sign in / Sign up page
│   ├── home.css        ← Home dashboard & letter cards
│   └── compose.css     ← Letter composer, panels, canvas, stickers
├── js/
│   ├── app.js          ← Navigation, paper, font, ink, send modal
│   ├── canvas.js       ← Handwriting canvas (mouse + touch)
│   ├── stickers.js     ← Sticker & phrase placement + drag
│   └── timer.js        ← Writing session countdown timer
├── assets/
│   └── (screenshots, icons — add your own)
└── slides/
    └── LetterBloom_Presentation.pptx
```

---

## 🎨 Color Palette

| Name        | Hex       | Use                       |
|-------------|-----------|---------------------------|
| Olive Dark  | `#5E5C2D` | Nav, headers, buttons     |
| Olive       | `#999A57` | Accents, borders          |
| Marigold    | `#FC9C51` | Primary CTA, highlights   |
| Golden Peach| `#FEC67C` | Logo, golden text         |
| Blush       | `#F9BDB0` | Soft accents, timer       |
| Mauve Purple| `#A16A84` | Cards, badges, stickers   |
| Cream       | `#FAF4E8` | Letter paper base         |
| Ink         | `#2C1F0E` | Body text                 |

---

## 🚀 How to Run

No build step needed — this is a pure HTML/CSS/JS project.

**Option 1: Open directly**
```
Open index.html in any browser
```

**Option 2: Local server (recommended)**
```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```
Then visit `http://localhost:8000`

---

## 📱 App Workflow

```
Sign In / Sign Up
      ↓
  Home Page (Dashboard)
  • Letters Received (with timer)
  • Letters Sent
  • Drafts
      ↓
  Compose Letter
  • Choose paper, font, ink
  • Write or handwrite
  • Add stickers & media
      ↓
  Seal & Send
  • Enter recipient email
  • Set timer
  • Confirm & send
      ↓
  Letter delivered as encrypted private link
  → Opens only when timer breaks
  → Sender cannot see it again
```

---

## 🔐 Letter Rules

- Once sent → **cannot be edited or deleted** by sender
- Sender **cannot view** the letter after sending (to someone else)
- Recipient **cannot open** until timer expires
- Writing to yourself → only **you** can open it when timer breaks
- Stored in recipient's **email** — survives app uninstall
- **End-to-end encrypted**

---

## 🖥️ Built With

- HTML5, CSS3, Vanilla JavaScript
- Canvas API (handwriting)
- Google Fonts — Cinzel Decorative, IM Fell English, Homemade Apple, Sacramento, Cormorant Upright
- No frameworks, no dependencies

---

## 📂 Slides

The full presentation (10 slides, vintage garden design) is in the `/slides` folder.

---

*Letter Bloom — App Design Prototype · 2026*
