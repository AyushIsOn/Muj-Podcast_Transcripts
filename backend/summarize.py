"""
Segment Summarizer

Summarizes each segment in the table of contents using a hosted LLM API.
Supports Groq (free tier) and OpenRouter.

Usage:
    python summarize.py --toc toc.json --transcript transcript.json --output full.json
    python summarize.py --toc toc.json --transcript transcript.json --provider groq
"""

import argparse
import json
import os
import sys
from pathlib import Path


def get_groq_client():
    try:
        from groq import Groq
    except ImportError:
        print("Install groq: pip install groq", flush=True)
        sys.exit(1)

    api_key = os.environ.get("GROQ_API_KEY")
    if not api_key:
        print("ERROR: Set GROQ_API_KEY environment variable", flush=True)
        sys.exit(1)
    return Groq(api_key=api_key)


def summarize_with_groq(text: str, topic_title: str) -> str:
    """Summarize a segment of transcript text using Groq's Llama 3 model."""
    client = get_groq_client()

    prompt = (
        f"You are summarizing a podcast segment about \"{topic_title}\". "
        f"Write a single concise sentence (max 50 words) summarizing the key point of this segment.\n\n"
        f"Transcript segment:\n{text}\n\nSummary:"
    )

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=80,
        temperature=0.3,
    )

    return response.choices[0].message.content.strip()


def summarize_with_openrouter(text: str, topic_title: str) -> str:
    """Summarize using OpenRouter API."""
    import requests

    api_key = os.environ.get("OPENROUTER_API_KEY")
    if not api_key:
        print("ERROR: Set OPENROUTER_API_KEY environment variable", flush=True)
        sys.exit(1)

    prompt = (
        f"Summarize this podcast segment about \"{topic_title}\" in one concise sentence (max 50 words):\n\n"
        f"{text}\n\nSummary:"
    )

    response = requests.post(
        "https://openrouter.ai/api/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        json={
            "model": "meta-llama/llama-3.3-70b-instruct:free",
            "messages": [{"role": "user", "content": prompt}],
            "max_tokens": 80,
            "temperature": 0.3,
        },
        timeout=30,
    )

    data = response.json()
    if "error" in data:
        raise RuntimeError(f"OpenRouter error: {data['error']}")

    return data["choices"][0]["message"]["content"].strip()


def summarize_segments(
    toc: list[dict],
    transcript: list[dict],
    provider: str = "groq",
) -> list[dict]:
    """Recursively summarize all segments in the ToC tree."""

    def get_segment_text(seg_ids: list[str]) -> str:
        lines = []
        for sid in seg_ids:
            seg = next((s for s in transcript if s["id"] == sid), None)
            if seg:
                lines.append(seg["text"])
        return " ".join(lines)

    def walk(node: dict):
        text = get_segment_text(node["segmentIds"])
        print(f"  Summarizing: {node['title']}...", flush=True)
        try:
            if provider == "groq":
                node["summary"] = summarize_with_groq(text, node["title"])
            else:
                node["summary"] = summarize_with_openrouter(text, node["title"])
        except Exception as e:
            print(f"  WARNING: Summarization failed for '{node['title']}': {e}", flush=True)
            node["summary"] = text[:200] + "..."

        for child in node.get("children", []):
            walk(child)

    for node in toc:
        walk(node)

    return toc


def main():
    parser = argparse.ArgumentParser(description="Summarize ToC segments")
    parser.add_argument("--toc", required=True, help="JSON file with ToC structure")
    parser.add_argument("--transcript", required=True, help="JSON file with transcript segments")
    parser.add_argument("--output", default="full_output.json", help="Output JSON path")
    parser.add_argument("--provider", default="groq", choices=["groq", "openrouter"], help="LLM provider")
    args = parser.parse_args()

    with open(args.toc, encoding="utf-8") as f:
        toc = json.load(f)

    with open(args.transcript, encoding="utf-8") as f:
        transcript_data = json.load(f)
        transcript = transcript_data.get("segments", transcript_data)

    print(f"Summarizing {count_nodes(toc)} segments using {args.provider}...", flush=True)
    toc = summarize_segments(toc, transcript, args.provider)

    output = {
        "transcript": transcript,
        "tableOfContents": toc,
    }

    with open(args.output, "w", encoding="utf-8") as f:
        json.dump(output, f, indent=2, ensure_ascii=False)

    print(f"Full output saved to: {args.output}", flush=True)


def count_nodes(nodes: list[dict]) -> int:
    total = 0
    for n in nodes:
        total += 1 + count_nodes(n.get("children", []))
    return total


if __name__ == "__main__":
    main()
