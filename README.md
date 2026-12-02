# LEGAME-FPS (LEFPS)

**Pure Grok remake** of the original Google AI Studio LEGAME-GEMINI project.

**Official production URL:** https://official-legame-fps.vercel.app

3D tactical first-person shooter featuring:
- Offline bot matches
- Local LAN / hotspot multiplayer
- Online multiplayer servers
- LEID accounts system
- Friends & social
- Global leaderboards
- Gmail SMTP email delivery
- Mobile / tablet / laptop adaptive UI
- Android LAN host support

**No Gemini API key required.** Fully standalone.

## Quick Start

```bash
cp .env.example .env
# Edit .env with your SMTP + Firebase credentials

npm install --legacy-peer-deps
npm run dev
```

## Environment Variables

```env
# Gmail SMTP (required for email features)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your_16_char_app_password
SMTP_FROM=LEGAME <your-gmail@gmail.com>

# Official production URL
APP_URL=https://official-legame-fps.vercel.app
```

## Deployment

- **GitHub**: https://github.com/leccgamesandapps-art/LEGAME-GROK
- **Vercel Project**: legame-fps
- **Official Domain**: https://official-legame-fps.vercel.app

Original AI Studio source: https://github.com/LEDeveloper-web/LEGAME-GEMINI
