# CoPlay - AI Real-time Story Co-creation Companion

> Kids create, AI weaves stories in real-time.

CoPlay is an AI-powered companion that watches children create with clay, drawings, or blocks, and weaves their creations into an evolving story in real-time.

## Features

- **Real-time Video Understanding**: AI sees what kids are creating through iPad's camera
- **Live Story Generation**: Stories evolve as kids add new creations
- **Voice Interaction**: Natural voice conversations in storytelling tone
- **Theater Stage Design**: Custom 3D-printed iPad stand creates immersive experience

## Tech Stack

- **Frontend**: Web App (PWA) with WebRTC/WebSocket
- **Backend**: FastAPI for session management
- **AI**: Google Gemini 3 Live API (multimodal real-time)
- **Hardware**: iPad + 45° refraction prism + 3D-printed theater stand

## Project Structure

```
coplay-gemini/
├── src/
│   ├── frontend/      # PWA web app
│   └── backend/       # FastAPI server
├── docs/
│   └── prd/           # Product design docs (symlink)
└── tests/
```

## Development

### Prerequisites

- Python 3.11+
- Node.js 20+
- Gemini API Key

### Setup

```bash
# Backend
cd src/backend
uv venv && source .venv/bin/activate
uv sync

# Frontend
cd src/frontend
npm install
```

### Run

```bash
# Backend
cd src/backend
uvicorn main:app --reload

# Frontend
cd src/frontend
npm run dev
```

## Timeline

- **2026-01-28**: Gemini Live API connection
- **2026-02-01**: Alpha demo
- **2026-02-07**: User testing at Shenzhen SIAT Winter Camp
- **2026-02-09**: Hackathon submission deadline

## Team

- Developer: Honghao
- Curriculum Design: Amy (Li Xichen)

## License

MIT

---

*Built for [Gemini 3 Hackathon](https://gemini3.devpost.com)*
