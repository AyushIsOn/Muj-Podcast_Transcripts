# ToC-LLM Transcript Navigator — Backend Pipeline

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  FRONTEND (Vercel / Netlify)                                │
│  - React / Vite static site                                 │
│  - Audio upload + waveform visualisation                    │
│  - Player controls (play, seek)                             │
│  - Navigable ToC tree (click → seek)                        │
│  - Segment summaries panel                                  │
│  - API key input for Groq / DeepSeek (BYOK)                 │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS + CORS
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  BACKEND (Render free tier)                                 │
│  - FastAPI proxy (main.py)                                  │
│  - Forwards summarization requests to Groq/DeepSeek         │
│  - Handles CORS and API key passthrough                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP calls
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  LIGHTNING AI (Free GPU)                                    │
│  - Runs WhisperX on uploaded audio                          │
│  - Runs ToC-LLM for hierarchical topic segmentation         │
│  - Outputs: structured JSON with timestamps, ToC, summaries │
└─────────────────────────────────────────────────────────────┘
```

## Files

| File | Purpose | Where to run |
|------|---------|-------------|
| `main.py` | FastAPI proxy for summarization | Render (free tier) |
| `pipeline.py` | Full orchestrator: transcribe → ToC → summarize | Lightning AI (GPU) |
| `transcribe.py` | WhisperX wrapper with word timestamps | Lightning AI (GPU) |
| `toc_generate.py` | ToC-LLM wrapper for hierarchical topics | Lightning AI (GPU) |
| `summarize.py` | Segment summarizer via Groq/DeepSeek | Lightning AI (GPU) |
| `lightning_setup.sh` | One-command Lightning AI setup script | Lightning AI |
| `requirements.txt` | WhisperX + ToC-LLM deps (GPU) | Lightning AI |
| `requirements_api.txt` | FastAPI deps (CPU-only) | Render |

## Deploy on Render (Backend API)

1. Create a new **Web Service** on Render
2. Connect your GitHub repo
3. Settings:
   - **Runtime**: Python 3.12
   - **Build Command**: `cd backend && pip install -r requirements_api.txt`
   - **Start Command**: `cd backend && uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Add environment variable: none required (BYOK model)
5. Deploy → gets a URL like `https://your-app.onrender.com`

## Run on Lightning AI (GPU Pipeline)

```bash
bash lightning_setup.sh

# Run full pipeline
python pipeline.py --audio podcast.mp3 --title "My Podcast" --summarize

# Or individual steps
python transcribe.py --audio audio.mp3 --output transcript.json
python toc_generate.py --transcript transcript.json --output toc.json
python summarize.py --toc toc.json --transcript transcript.json --output full.json
```
