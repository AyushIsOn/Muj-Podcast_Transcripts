"""
Render Backend — FastAPI Proxy for ToC-LLM Transcript Navigator

Deploys on Render free tier. Proxies transcription/ToC requests to Lightning AI.
Handles CORS, API key passthrough, and optional session state.

Run locally:
    uvicorn main:app --reload --port 8000

Deploy on Render:
    - Build command: pip install -r requirements.txt
    - Start command: uvicorn main:app --host 0.0.0.0 --port $PORT
"""

import os
import json
from typing import Optional
from datetime import datetime

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Transcript Navigator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "https://your-frontend.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Models ──

class HealthResponse(BaseModel):
    status: str
    timestamp: str
    version: str


class SummarizeRequest(BaseModel):
    text: str
    topic_title: str
    provider: str = "groq"
    api_key: str


class SummarizeResponse(BaseModel):
    summary: str
    provider: str


# ── Routes ──

@app.get("/")
async def root():
    return {"service": "Transcript Navigator API", "docs": "/docs"}


@app.get("/health", response_model=HealthResponse)
async def health():
    return HealthResponse(
        status="ok",
        timestamp=datetime.utcnow().isoformat(),
        version="0.1.0",
    )


@app.post("/api/summarize", response_model=SummarizeResponse)
async def summarize(req: SummarizeRequest):
    """
    Summarize a transcript segment using the user's own API key.
    Proxies the request to Groq or DeepSeek.
    """
    if not req.api_key:
        raise HTTPException(status_code=400, detail="API key is required")

    if not req.text.strip():
        raise HTTPException(status_code=400, detail="Text is required")

    try:
        summary = await _summarize(req)
        return SummarizeResponse(
            summary=summary,
            provider=req.provider,
        )
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"LLM request failed: {str(e)}")


async def _summarize(req: SummarizeRequest) -> str:
    prompt = (
        f"Summarize this podcast segment about \"{req.topic_title}\" "
        f"in one concise sentence (max 50 words):\n\n{req.text}\n\nSummary:"
    )

    if req.provider == "groq":
        return await _groq_summarize(req.api_key, prompt)
    elif req.provider == "deepseek":
        return await _deepseek_summarize(req.api_key, prompt)
    else:
        raise HTTPException(status_code=400, detail=f"Unknown provider: {req.provider}")


async def _groq_summarize(api_key: str, prompt: str) -> str:
    import httpx

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(
            "https://api.groq.com/openai/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": "llama-3.3-70b-versatile",
                "messages": [{"role": "user", "content": prompt}],
                "max_tokens": 80,
                "temperature": 0.3,
            },
        )

    if response.status_code != 200:
        raise Exception(f"Groq API error ({response.status_code}): {response.text}")

    data = response.json()
    return data["choices"][0]["message"]["content"].strip()


async def _deepseek_summarize(api_key: str, prompt: str) -> str:
    import httpx

    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(
            "https://api.deepseek.com/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": "deepseek-chat",
                "messages": [{"role": "user", "content": prompt}],
                "max_tokens": 80,
                "temperature": 0.3,
            },
        )

    if response.status_code != 200:
        raise Exception(f"DeepSeek API error ({response.status_code}): {response.text}")

    data = response.json()
    return data["choices"][0]["message"]["content"].strip()


# ── Entry point ──

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
