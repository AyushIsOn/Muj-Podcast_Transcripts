# 📘 Complete Technical Notes: Building a ToC-LLM Transcript Navigator

These notes provide a step-by-step, actionable guide to building a web application that transcribes speech, generates a hierarchical table of contents, and provides a navigable interface.

## 1. Core Components Overview

| Component | Tool | Role |
| :--- | :--- | :--- |
| **Transcription** | WhisperX | Generates high-accuracy transcripts with word-level timestamps from audio files. |
| **Structure Generation** | ToC-LLM | Uses a fine-tuned LLM to create a multi-level table of contents from the transcript text. |
| **Summarization** | General LLM (e.g., Groq) | Creates a short summary for each identified topic segment. |
| **Web App** | React + Vite | Provides the user interface for uploading files and displaying the interactive transcript and ToC. |
| **Backend API** | FastAPI (on Render) | Handles API requests, proxies calls to external services, and manages database operations. |
| **Database** | Neon / Supabase (PostgreSQL) | Stores user data, session information, and processed results. |
| **Cloud Storage** | Cloudflare R2 | Stores uploaded audio files and generated JSON outputs. |

## 2. Step 1: Transcription with WhisperX

WhisperX is an open-source, GPU-accelerated tool that generates accurate transcripts with precise word-level timestamps.

**Code & Repository:**
- **GitHub Repository:** [m-bain/whisperX](https://github.com/m-bain/whisperX)
- **Official Documentation:** [WhisperX ReadTheDocs](https://whisperx.readthedocs.io/)

**Hardware & Platform Requirements:**
- **Memory:** Requires a GPU with a minimum of 8GB VRAM for optimal performance.
- **Free Platform Options:**
    - **Lightning AI:** Provides 1 free active CPU Studio and 15 monthly Lightning credits, which includes approximately 22 free GPU hours/month on consistent machines or 80 hours on interruptible machines[reference:0].
    - **Hugging Face Spaces:** Can be upgraded to use GPU. Additionally, you can ✉️ request a free community grant for a cool demo[reference:1]. The platform offers a dynamic GPU allocation service called "ZeroGPU" that uses NVIDIA H200 GPUs[reference:2].

**Standard Usage (Direct CLI):**
1.  Install WhisperX: `pip install whisperx`
2.  Run transcription: `whisperx audio.mp3 --model large-v2 --align_model WAV2VEC2_ASR_LARGE_LV60K_960H --output_format json`

## 3. Step 2: Table of Contents & Summarization

**ToC-LLM (from the paper):**
- **GitHub Repository:** [steffrs/toc-llm](https://github.com/steffrs/toc-llm)
- **Core Model:** `unsloth/Mistral-Nemo-Instruct-2407-bnb-4bit` (12B parameter model quantized to 4-bit, requiring ~9.6GB VRAM).
- **Inference Script:** `create_toc.py` (requires a `.txt` file with exactly one sentence per line).
- **Hosting For Free:**
    - **Hugging Face Spaces:** The core ToC-LLM model can be hosted here as a Gradio or FastAPI app. The platform offers free CPU instances and GPUs for faster inference[reference:3].
    - **Lightning AI:** Can also run the ToC-LLM model using its free GPU credits[reference:4].

**Segment Summarization (General LLM):**
- **Purpose:** Generate a short summary for each identified segment from the ToC.
- **Method:** For each segment's text block, call a generic LLM API.
- **Free API Options:**
    - **Groq Cloud:** Offers a generous free tier for their Llama-3 and Mixtral models.
    - **OpenRouter:** Provides a unified API to access multiple models, including free options.
    - **DeepSeek:** Offers a low-cost API with initial free credits.

## 4. Step 3: Web App Development (Frontend & Backend)

**Frontend (User Interface):**
- **Tech Stack:** React, Vue, or Svelte.
- **Role:**
    - Provide a file upload interface.
    - Display the interactive transcript with sentence-level highlighting.
    - Render the hierarchical ToC tree for navigation.
    - Integrate an audio player that can seek to specific timestamps.
- **Hosting:**
    - **Vercel (Hobby Tier):** Provides a generous free tier with 100 GB of bandwidth, 6,000 build minutes, and 100 GB-hours of serverless function execution per month[reference:5].
    - **Netlify (Free Plan):** Offers 100 GB bandwidth, 300 build minutes, and 125,000 function invocations per month[reference:6].

**Backend (API & Logic):**
- **Tech Stack:** FastAPI (Python) or Flask.
- **Role:**
    - **Proxy API Calls:** Relay requests from the frontend to external services (e.g., Groq, OpenRouter), hiding the user's API keys.
    - **Manage Database:** Handle data operations for user accounts, projects, and job statuses.
    - **Orchestrate Pipelines:** Coordinate the transcription and ToC generation workflow.
- **Hosting:**
    - **Render (Free Tier):** Offers 750 instance hours/month. **Important:** The free service will spin down to sleep after approximately 10-15 minutes of inactivity, requiring a cold start on the next request[reference:7][reference:8].
    - **Koyeb (Free Tier):** A Heroku alternative that provides a free container deployment with 550 hours/month runtime[reference:9].

## 5. Step 4: Database & Cloud Storage

**Database (PostgreSQL):**
- **Supabase (Free Tier):** Provides 500 MB of database storage, 1 GB of file storage, and 50,000 monthly active users[reference:10][reference:11].
- **Neon (Free Tier):** Offers a serverless PostgreSQL database with 500 MB of storage.
- **PlanetScale (Free Tier):** A serverless MySQL database that integrates well with Vercel[reference:12].

**Cloud Storage (for Audio & JSON files):**
- **Cloudflare R2 (Free Tier):** Provides 10 GB of storage per month, with 10 million read operations and 1 million write operations. **Key Benefit:** No egress fees for data transfer out[reference:13][reference:14][reference:15].
- **AWS S3 (Free Tier):** Offers 5 GB of standard storage for 12 months.

## 6. Step 5: The Complete Deployment Workflow

This workflow assumes you are using the following free-tier services: **Vercel** (frontend), **Render** (backend API), **Neon** (PostgreSQL database), **Cloudflare R2** (object storage), and **Groq** (LLM API).

**Workflow Description:** The process begins with the user uploading an audio file. The backend saves this file to Cloudflare R2, then runs WhisperX transcription. The transcript is parsed sentence-by-sentence, and a ToC is generated using the ToC-LLM model. Each segment is summarized via Groq's API. The structured data is saved to the PostgreSQL database, and the frontend fetches this data to render the final interactive interface.

paaper: https://www.isca-archive.org/interspeech_2025/freisinger25_interspeech.pdf

https://github.com/steffrs/toc-llm

ToC-LLM Pre-trained Model: https://huggingface.co/unsloth/Mistral-Nemo-Instruct-2407-bnb-4bit

WhisperX Repository: 

https://github.com/m-bain/whisperX

WhisperX Model Pre-trained Weights: https://huggingface.co/openai/whisper-large-v2