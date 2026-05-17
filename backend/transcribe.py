"""
WhisperX Transcription Wrapper

Transcribes audio to text with word-level timestamps using WhisperX.
Outputs a JSON file with word-level alignment data.

Usage:
    python transcribe.py --audio input.mp3 --output transcript.json
    python transcribe.py --audio input.wav --model large-v2 --language en
"""

import argparse
import json
import sys
from pathlib import Path

import whisperx


def transcribe(
    audio_path: str,
    model_name: str = "large-v2",
    language: str | None = None,
    device: str = "cuda",
    compute_type: str = "float16",
    batch_size: int = 16,
) -> dict:
    """
    Run WhisperX transcription + alignment pipeline.

    Returns a dict with:
      - segments: list of {text, start, end, words: [{word, start, end, score}]}
      - language: detected language code
    """
    print(f"Loading WhisperX model: {model_name}", flush=True)
    model = whisperx.load_model(model_name, device, compute_type=compute_type)

    print(f"Loading audio: {audio_path}", flush=True)
    audio = whisperx.load_audio(audio_path)

    if language is None:
        print("Detecting language...", flush=True)
        audio_np = whisperx.load_audio(audio_path)
        language = detect_language(model, audio_np)

    print(f"Transcribing (language={language})...", flush=True)
    result = model.transcribe(audio, batch_size=batch_size, language=language)
    print(f"  Done. {len(result['segments'])} segments.", flush=True)

    print("Loading alignment model...", flush=True)
    model_a, metadata = whisperx.load_align_model(
        language_code=language, device=device
    )

    print("Aligning words to audio...", flush=True)
    result = whisperx.align(
        result["segments"],
        model_a,
        metadata,
        audio,
        device,
        return_char_alignments=False,
    )

    return result


def detect_language(model, audio) -> str:
    audio_dict = {"waveform": audio, "sample_rate": 16000}
    segments = model.transcribe(audio, batch_size=1)
    return segments.get("language", "en")


def result_to_output(result: dict) -> dict:
    """Convert WhisperX result dict to our output format."""
    segments = []
    for i, seg in enumerate(result.get("segments", [])):
        words = []
        if "words" in seg:
            for w in seg["words"]:
                word_text = w.get("word", "").strip()
                if not word_text:
                    continue
                words.append({
                    "word": word_text,
                    "start": round(w.get("start", 0), 3),
                    "end": round(w.get("end", 0), 3),
                })

        segments.append({
            "id": f"seg-{i}",
            "startTime": round(seg.get("start", 0), 3),
            "endTime": round(seg.get("end", 0), 3),
            "text": seg.get("text", "").strip(),
            "words": words,
        })

    return {
        "language": result.get("language", "en"),
        "segments": segments,
    }


def main():
    parser = argparse.ArgumentParser(description="Transcribe audio with WhisperX")
    parser.add_argument("--audio", required=True, help="Path to audio file")
    parser.add_argument("--output", default="transcript.json", help="Output JSON path")
    parser.add_argument("--model", default="large-v2", help="Whisper model name")
    parser.add_argument("--language", default=None, help="Language code (auto-detect if not set)")
    parser.add_argument("--device", default="cuda", help="Device: cuda or cpu")
    parser.add_argument("--batch-size", type=int, default=16, help="Batch size for transcription")
    args = parser.parse_args()

    result = transcribe(
        audio_path=args.audio,
        model_name=args.model,
        language=args.language,
        device=args.device,
        batch_size=args.batch_size,
    )

    output = result_to_output(result)

    with open(args.output, "w", encoding="utf-8") as f:
        json.dump(output, f, indent=2, ensure_ascii=False)

    print(f"Transcript saved to: {args.output}", flush=True)
    print(f"  Language: {output['language']}", flush=True)
    print(f"  Segments: {len(output['segments'])}", flush=True)


if __name__ == "__main__":
    main()
