"""
Full Pipeline Orchestrator

Runs the complete transcript processing pipeline:
  1. WhisperX transcription + word alignment
  2. ToC-LLM hierarchical topic segmentation
  3. (Optional) Segment summarization via Groq/OpenRouter

Usage:
    python pipeline.py --audio podcast.mp3 --output result.json
    python pipeline.py --audio podcast.mp3 --output result.json --summarize
    python pipeline.py --audio podcast.mp3 --title "My Podcast" --summarize
"""

import argparse
import json
import os
import sys
import time
from pathlib import Path

# Add scripts directory to path for imports
sys.path.insert(0, str(Path(__file__).resolve().parent))

from transcribe import transcribe, result_to_output
from toc_generate import parse_toc_to_structure, parse_transcript_json, generate_toc


def run_pipeline(
    audio_path: str,
    title: str = "Untitled",
    model_name: str = "large-v2",
    language: str | None = None,
    device: str = "cuda",
    output_path: str = "output.json",
    summarize: bool = False,
    summarizer_provider: str = "groq",
    checkpoint: str | None = None,
) -> dict:
    """Run the full pipeline and return structured output."""

    start_time = time.time()

    # ── Step 1: Transcribe ──
    print("\n" + "=" * 60, flush=True)
    print("STEP 1/3: Transcription (WhisperX)", flush=True)
    print("=" * 60, flush=True)

    result = transcribe(
        audio_path=audio_path,
        model_name=model_name,
        language=language,
        device=device,
    )

    whisper_output = result_to_output(result)
    segments = whisper_output["segments"]

    duration = segments[-1]["endTime"] if segments else 0.0

    sentences = [seg["text"] for seg in segments]
    pauses = [0.0]
    for i in range(len(segments) - 1):
        pause = segments[i + 1]["startTime"] - segments[i]["endTime"]
        pauses.append(max(0.0, round(pause, 2)))

    print(f"  ✓ Transcription complete: {len(segments)} segments, {duration:.1f}s", flush=True)

    # ── Step 2: Generate ToC ──
    print("\n" + "=" * 60, flush=True)
    print("STEP 2/3: Table of Contents (ToC-LLM)", flush=True)
    print("=" * 60, flush=True)

    if len(sentences) <= 3:
        print("  WARNING: Too few sentences for ToC generation. Skipping.", flush=True)
        toc_structure = []
    else:
        gen_toc = generate_toc(sentences, pauses, checkpoint)
        toc_structure = parse_toc_to_structure(gen_toc, sentences, pauses)

    print(f"  ✓ ToC generated: {len(toc_structure)} top-level topics", flush=True)

    # ── Step 3: Summarize segments ──
    if summarize and toc_structure:

        def count_nodes(nodes):
            total = 0
            for n in nodes:
                total += 1 + count_nodes(n.get("children", []))
            return total

        total_nodes = count_nodes(toc_structure)

        print("\n" + "=" * 60, flush=True)
        print(f"STEP 3/3: Segment Summarization ({total_nodes} segments)", flush=True)
        print("=" * 60, flush=True)

        from summarize import summarize_segments
        toc_structure = summarize_segments(
            toc=toc_structure,
            transcript=segments,
            provider=summarizer_provider,
        )
        print("  ✓ Summaries generated", flush=True)
    else:
        print("\nSTEP 3/3: Skipped (--summarize not set)", flush=True)

    elapsed = time.time() - start_time
    print(f"\nPipeline complete in {elapsed:.1f}s", flush=True)

    return {
        "id": Path(audio_path).stem,
        "title": title,
        "status": "completed",
        "duration": duration,
        "transcript": segments,
        "tableOfContents": toc_structure,
    }


def main():
    parser = argparse.ArgumentParser(description="Full transcript processing pipeline")
    parser.add_argument("--audio", required=True, help="Path to audio file")
    parser.add_argument("--title", default=None, help="Episode title")
    parser.add_argument("--model", default="large-v2", help="Whisper model name")
    parser.add_argument("--language", default=None, help="Language code (auto-detect if not set)")
    parser.add_argument("--device", default="cuda", help="Device for WhisperX inference")
    parser.add_argument("--output", default="output.json", help="Output JSON path")
    parser.add_argument("--summarize", action="store_true", help="Summarize each segment via LLM API")
    parser.add_argument("--provider", default="groq", choices=["groq", "openrouter"], help="LLM provider for summaries")
    parser.add_argument("--checkpoint", default=None, help="Path to ToC-LLM checkpoint directory")
    args = parser.parse_args()

    title = args.title or Path(args.audio).stem

    output = run_pipeline(
        audio_path=args.audio,
        title=title,
        model_name=args.model,
        language=args.language,
        device=args.device,
        output_path=args.output,
        summarize=args.summarize,
        summarizer_provider=args.provider,
        checkpoint=args.checkpoint,
    )

    with open(args.output, "w", encoding="utf-8") as f:
        json.dump(output, f, indent=2, ensure_ascii=False)

    print(f"\nFinal output saved to: {args.output}", flush=True)


if __name__ == "__main__":
    main()
