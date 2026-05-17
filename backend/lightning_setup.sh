#!/bin/bash
# Lightning AI Studio — Complete Setup Script
# Run this in your Lightning AI Studio terminal.
# It clones the ToC-LLM repo, installs dependencies, pulls model weights,
# and sets up the backend pipeline scripts.

set -e

echo "========================================"
echo "ToC-LLM Transcript Navigator Setup"
echo "========================================"

# ── Clone ToC-LLM ──
echo ""
echo "[1/5] Cloning ToC-LLM repository..."
if [ ! -d "toc-llm" ]; then
    git clone https://github.com/steffrs/toc-llm.git
else
    echo "  toc-llm already exists, skipping clone."
fi

# ── Pull LFS model weights ──
echo ""
echo "[2/5] Pulling model weights (Git LFS)..."
cd toc-llm
git lfs install
git lfs pull
echo "  Model weights pulled."
cd ..

# ── Install pip dependencies ──
echo ""
echo "[3/5] Installing Python dependencies..."
pip install --upgrade pip

# Core: WhisperX + ToC-LLM
pip install whisperx

pip install -r toc-llm/requirements.txt

# Optional: Groq client for summarization
pip install groq 2>/dev/null || echo "  (groq package optional, skipping)"

# Optional: requests for OpenRouter
pip install requests 2>/dev/null || echo "  (requests already installed)"

echo "  Dependencies installed."

# ── Copy backend scripts ──
echo ""
echo "[4/5] Copying backend pipeline scripts..."
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

# If running from the backend directory:
if [ -f "$SCRIPT_DIR/pipeline.py" ]; then
    cp "$SCRIPT_DIR"/pipeline.py .
    cp "$SCRIPT_DIR"/transcribe.py .
    cp "$SCRIPT_DIR"/toc_generate.py .
    cp "$SCRIPT_DIR"/summarize.py .
    echo "  Scripts copied from $SCRIPT_DIR"
else
    echo "  WARNING: Backend scripts not found at $SCRIPT_DIR"
    echo "  You can copy them manually: cp backend/*.py ."
fi

# ── Verify setup ──
echo ""
echo "[5/5] Verifying setup..."

python -c "
import torch
print(f'  PyTorch version: {torch.__version__}')
print(f'  CUDA available: {torch.cuda.is_available()}')
if torch.cuda.is_available():
    print(f'  GPU: {torch.cuda.get_device_name(0)}')
    print(f'  VRAM: {torch.cuda.get_device_properties(0).total_mem / 1024**3:.1f} GB')
"

if [ -d "toc-llm/models/pre-trained_on_wiki-727k/final-lora-only" ]; then
    echo "  ✓ ToC-LLM model checkpoint found"
else
    echo "  ✗ ToC-LLM model checkpoint NOT found. Run: cd toc-llm && git lfs pull"
fi

echo ""
echo "========================================"
echo "Setup complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "  1. Set API key (for summarization):"
echo "     export GROQ_API_KEY=\"gsk_...\""
echo ""
echo "  2. Run the pipeline:"
echo "     python pipeline.py --audio /path/to/audio.mp3 --title \"My Podcast\" --summarize"
echo ""
echo "  3. Or run individual steps:"
echo "     python transcribe.py --audio audio.mp3 --output transcript.json"
echo "     python toc_generate.py --transcript transcript.json --output toc.json"
echo ""
