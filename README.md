# ⚡ GymTracker

A production-ready personal gym tracker web application built with **React + Vite**, backed by **Supabase** (PostgreSQL + Storage). Fully responsive across desktop, tablet, and mobile.

---

## 🚀 Live Demo

> Deploy to Vercel — see [Deployment](#deployment) section below.

---

## ✨ Features

### 🏋️ Exercise Manager
- Organize exercises into **Plan A**, **Plan B**, and **Plan C** (e.g. Back Day / Chest Day / Leg Day)
- Add exercises with: name, sets, reps, and an optional video upload
- Videos are uploaded to **Supabase Storage** and streamed directly — no size limits from localStorage
- Video cards use a **9:16 portrait aspect ratio** optimized for vertical workout videos
- Delete exercises with a confirm-click guard

### ⏱️ Rest Timer
- Preset buttons: **1 / 2 / 3 / 4 / 5 minutes**
- Circular **SVG progress ring** with smooth animation
- Start / Pause / Resume / Reset controls
- **Audio beep** (Web Audio API — no audio file needed) when countdown reaches zero

### 🎨 Design
- Dark gym aesthetic — matched from a custom design system
- Fonts: **Bebas Neue** (display) · **Barlow** (body) · **Barlow Condensed** (labels/caps)
- Color palette: deep black bg · red-orange accent (`#e8350e`) · gold stat values (`#f5c518`)
- Smooth card hover effects, animated tab underlines, glassmorphism-style cards
- Fully responsive: **3 columns** (desktop) · **2 columns** (tablet) · **1 column** (mobile)

---

## 🗂️ Project Structure

```
gym-tracker/
├── index.html
├── vite.config.js
├── vercel.json              ← SPA routing for Vercel
├── .env.example             ← Environment variable template
└── src/
    ├── main.jsx
    ├── App.jsx              ← Tab state (Plan A/B/C)
    ├── index.css            ← All styles + responsive breakpoints
    ├── lib/
    │   └── supabase.js      ← Supabase client init
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ExerciseManager.jsx
    │   ├── ExerciseCard.jsx
    │   ├── AddExerciseModal.jsx
    │   └── RestTimer.jsx
    └── hooks/
        ├── useExercises.js  ← Supabase CRUD + video upload
        ├── useTimer.js      ← Countdown logic + audio beep
        └── useLocalStorage.js
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite 5 |
| Database | Supabase (PostgreSQL) |
| File Storage | Supabase Storage |
| Styling | Vanilla CSS (no frameworks) |
| Deployment | Vercel |

---

## ⚙️ Local Setup

### 1. Clone the repo

```bash
git clone https://github.com/Jordan1881/GYM-Tracker.git
cd GYM-Tracker
npm install
```

### 2. Create a Supabase project

Go to [supabase.com](https://supabase.com) → New project.

#### Run this SQL in the Supabase SQL Editor:

```sql
-- Create exercises table
CREATE TABLE exercises (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  sets integer NOT NULL,
  reps integer NOT NULL,
  video_url text,
  plan text NOT NULL DEFAULT 'A',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS with open policy (personal app)
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all" ON exercises FOR ALL USING (true) WITH CHECK (true);

-- Allow public storage access
ALTER TABLE storage.objects DISABLE ROW LEVEL SECURITY;
```

#### Create a Storage bucket:

- Go to **Storage** → **New bucket**
- Name: `exercise-videos`
- Enable **Public bucket** ✓

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in your credentials from **Supabase → Settings → API**:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🚢 Deployment

### Vercel (recommended)

1. Push the repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo
3. Add environment variables in **Settings → Environment Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Click **Deploy** — `vercel.json` handles SPA routing automatically

```bash
# Or via Vercel CLI
npm i -g vercel
vercel --prod
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| `> 1024px` (Desktop) | 3-column exercise grid |
| `601px – 1024px` (Tablet) | 2-column exercise grid |
| `≤ 600px` (Mobile) | 1-column · compact header · scrollable timer presets |

---

## 🔒 Environment Variables

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key |

> ⚠️ Never commit your `.env` file. It is listed in `.gitignore`.

---

## 📄 License

MIT — free to use and modify.
