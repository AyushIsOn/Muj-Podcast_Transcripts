"""
ToC-LLM Wrapper

Generates a hierarchical table of contents from transcript sentences
using the pre-trained ToC-LLM model (LoRA-fine-tuned Mistral Nemo 12B).

Usage:
    python toc_generate.py --transcript transcript.json
    python toc_generate.py --transcript transcript.json --output toc.json
    python toc_generate.py --sentences sentences.txt
"""

import argparse
import json
import sys
from pathlib import Path

# Add toc-llm to Python path
TOC_LLM_DIR = Path(__file__).resolve().parent.parent / "toc-llm"
if str(TOC_LLM_DIR) not in sys.path:
    sys.path.insert(0, str(TOC_LLM_DIR))

from toc_llm.utils import set_seed
from toc_llm.inferrer import TocLlmInferrer, TocLlmInferrerConfig


def parse_transcript_json(json_path: str) -> tuple[list[str], list[float]]:
    """Parse transcript JSON from WhisperX output into sentences and pause durations."""
    with open(json_path, encoding="utf-8") as f:
        data = json.load(f)

    segments = data.get("segments", [])
    sentences = [seg["text"] for seg in segments]
    pauses = [0.0]
    for i in range(len(segments) - 1):
        pause = segments[i + 1]["startTime"] - segments[i]["endTime"]
        pauses.append(max(0.0, round(pause, 2)))

    return sentences, pauses


def parse_sentences_txt(txt_path: str) -> list[str]:
    """Parse a plain text file with one sentence per line."""
    with open(txt_path, encoding="utf-8") as f:
        return [line.strip() for line in f if line.strip()]


def parse_toc_to_structure(toc_text: str, sentences: list[str], pauses: list[float]) -> list[dict]:
    """
    Parse the ToC-LLM output text into a hierarchical structure
    that matches the frontend's ToCNode[] type.

    Input format from ToC-LLM:
        1 Introduction [0]
        1.1 Opening Remarks [3]
        2 Main Topic [7]
        2.1 Detail [12]

    Output: list of ToCNode dicts with children.
    """
    lines = [line.strip() for line in toc_text.strip().split("\n") if line.strip()]

    parsed = []
    for line in lines:
        parts = line.split()
        if not parts:
            continue

        numbered = parts[0]
        num_parts = [n for n in numbered.split(".") if any(c.isdigit() for c in n)]
        level = len(num_parts)

        sent_ref = parts[-1].strip()
        try:
            start_idx = int(sent_ref.strip("[]"))
        except ValueError:
            continue

        title = " ".join(parts[1:-1])

        parsed.append({
            "level": level,
            "startIndex": start_idx,
            "title": title,
        })

    if not parsed:
        return []

    nodes = []
    stack = []

    for i, entry in enumerate(parsed):
        next_start = parsed[i + 1]["startIndex"] if i + 1 < len(parsed) else len(sentences)
        segment_ids = [f"seg-{j}" for j in range(entry["startIndex"], next_start)]

        node = {
            "id": f"toc-{i}",
            "title": entry["title"],
            "level": entry["level"],
            "segmentIds": segment_ids,
            "summary": "",
            "children": [],
        }

        while stack and stack[-1]["level"] >= entry["level"]:
            stack.pop()

        if stack:
            stack[-1]["children"].append(node)
        else:
            nodes.append(node)

        stack.append(node)

    return nodes


def generate_toc(
    sentences: list[str],
    pauses: list[float] | None = None,
    checkpoint: str | None = None,
) -> str:
    """Generate table of contents using the pre-trained ToC-LLM model."""
    if checkpoint is None:
        checkpoint = str(TOC_LLM_DIR / "models" / "pre-trained_on_wiki-727k")

    set_seed(0)
    config = TocLlmInferrerConfig(checkpoint=checkpoint)
    inferrer = TocLlmInferrer(config)

    print(f"Generating ToC for {len(sentences)} sentences...", flush=True)
    gen_toc, _ = inferrer(sentences, pauses=pauses)

    print("Generated table of contents:", flush=True)
    print("-" * 80, flush=True)
    print(gen_toc, flush=True)
    print("-" * 80, flush=True)

    return gen_toc


def main():
    parser = argparse.ArgumentParser(description="Generate ToC from transcript")
    parser.add_argument("--transcript", default=None, help="WhisperX JSON output (with word timestamps)")
    parser.add_argument("--sentences", default=None, help="Plain text file, one sentence per line")
    parser.add_argument("--output", default=None, help="Output JSON path for structured ToC")
    parser.add_argument("--checkpoint", default=None, help="Path to ToC-LLM checkpoint directory")
    args = parser.parse_args()

    if args.transcript:
        sentences, pauses = parse_transcript_json(args.transcript)
    elif args.sentences:
        sentences = parse_sentences_txt(args.sentences)
        pauses = None
    else:
        print("ERROR: Provide either --transcript or --sentences", flush=True)
        sys.exit(1)

    if len(sentences) <= 3:
        print(f"ERROR: Input too short ({len(sentences)} sentences). Need at least 4.", flush=True)
        sys.exit(1)

    pauses_list = pauses if pauses is not None else None
    gen_toc = generate_toc(sentences, pauses_list, args.checkpoint)

    if args.output:
        structure = parse_toc_to_structure(gen_toc, sentences, pauses_list or [0.0] * len(sentences))
        with open(args.output, "w", encoding="utf-8") as f:
            json.dump(structure, f, indent=2, ensure_ascii=False)
        print(f"Structured ToC saved to: {args.output}", flush=True)


if __name__ == "__main__":
    main()
