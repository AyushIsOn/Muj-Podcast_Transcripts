import type { Project } from '../types'

export const completedProject: Project = {
  id: 'completed-1',
  title: 'The Future of AI Development with Large Language Models',
  status: 'completed',
  audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  duration: 287.4,
  createdAt: '2026-05-15T10:30:00Z',
  transcript: [
    { id: 'seg-1', speaker: 'Host', startTime: 0.0, endTime: 4.2, text: "Welcome back to the AI Frontiers podcast. I'm your host, Alex Chen, and today we're diving deep into the world of large language models." },
    { id: 'seg-2', speaker: 'Host', startTime: 4.3, endTime: 9.8, text: "Joining me today is Dr. Sarah Klein, a research scientist at DeepAI Labs, and Marcus Webb, founder of the OpenSourceAI initiative." },
    { id: 'seg-3', speaker: 'Sarah', startTime: 10.0, endTime: 14.5, text: "Thanks for having me, Alex. I'm really excited to talk about where this field is heading, especially with the recent breakthroughs we've seen." },
    { id: 'seg-4', speaker: 'Marcus', startTime: 14.7, endTime: 18.3, text: "Likewise. I think we're at a really interesting inflection point right now." },
    { id: 'seg-5', speaker: 'Host', startTime: 18.5, endTime: 24.1, text: "Let's start with the basics. Sarah, can you explain how large language models actually work, in terms our listeners can understand?" },
    { id: 'seg-6', speaker: 'Sarah', startTime: 24.3, endTime: 32.0, text: "Absolutely. At their core, LLMs are prediction engines. They're trained on vast amounts of text data from the internet, books, academic papers, and code repositories." },
    { id: 'seg-7', speaker: 'Sarah', startTime: 32.2, endTime: 39.6, text: "The key innovation is the transformer architecture, which allows the model to understand context across long passages by paying attention to relationships between words." },
    { id: 'seg-8', speaker: 'Host', startTime: 39.8, endTime: 43.2, text: "And when you say 'attention', you mean the model is literally deciding which parts of the input to focus on?" },
    { id: 'seg-9', speaker: 'Sarah', startTime: 43.4, endTime: 50.0, text: "Exactly. Think of it like reading a paragraph. Your brain naturally weights certain words as more important than others for understanding the meaning." },
    { id: 'seg-10', speaker: 'Sarah', startTime: 50.2, endTime: 56.0, text: "The attention mechanism does the same thing mathematically, computing relevance scores between every pair of tokens in the sequence." },
    { id: 'seg-11', speaker: 'Marcus', startTime: 56.3, endTime: 63.0, text: "And this is what makes the transformer so powerful compared to older architectures like RNNs. It can look at the entire context at once." },
    { id: 'seg-12', speaker: 'Host', startTime: 63.2, endTime: 69.0, text: "Let's talk about the open source movement. Marcus, you've been a huge advocate. Why do you think open source models matter?" },
    { id: 'seg-13', speaker: 'Marcus', startTime: 69.2, endTime: 76.5, text: "Transparency is the biggest reason. When the code and weights are open, researchers can audit the model for biases and safety issues that would otherwise be hidden." },
    { id: 'seg-14', speaker: 'Marcus', startTime: 76.7, endTime: 83.2, text: "But there's also the practical angle. Companies don't want to send their proprietary data to a third-party API. With open models, they can run inference locally." },
    { id: 'seg-15', speaker: 'Marcus', startTime: 83.4, endTime: 89.8, text: "The ecosystem has exploded in the last year. Models like Llama, Mistral, and Qwen are now competitive with proprietary offerings on many benchmarks." },
    { id: 'seg-16', speaker: 'Host', startTime: 90.0, endTime: 96.5, text: "Sarah, from a research perspective, how do you see the open versus closed debate playing out in the next few years?" },
    { id: 'seg-17', speaker: 'Sarah', startTime: 96.7, endTime: 104.0, text: "I think we'll see increasing convergence. The frontier models will push the boundaries, and open source will quickly close the gap by distilling and fine-tuning." },
    { id: 'seg-18', speaker: 'Sarah', startTime: 104.2, endTime: 111.5, text: "The really interesting work will be in making these models smaller and more efficient. A 7B parameter model that can run on a laptop is more transformative than any API-only model." },
    { id: 'seg-19', speaker: 'Host', startTime: 111.7, endTime: 118.0, text: "Speaking of efficiency, let's talk about the computational costs. Training these models requires massive GPU clusters. Is that sustainable?" },
    { id: 'seg-20', speaker: 'Marcus', startTime: 118.2, endTime: 126.0, text: "It's a valid concern. Training GPT-4 reportedly cost over a hundred million dollars. But we're seeing rapid improvements in hardware and training techniques." },
    { id: 'seg-21', speaker: 'Marcus', startTime: 126.2, endTime: 134.0, text: "Techniques like quantization, pruning, and knowledge distillation can reduce model sizes by 4x to 8x with minimal quality loss. That changes the economics dramatically." },
    { id: 'seg-22', speaker: 'Sarah', startTime: 134.2, endTime: 143.0, text: "There's also the inference cost to consider. Even if training is expensive, inference can be optimized with techniques like speculative decoding and continuous batching." },
    { id: 'seg-23', speaker: 'Host', startTime: 143.2, endTime: 149.5, text: "Let's shift gears to safety. There's been a lot of discussion about alignment and making sure these models behave as intended." },
    { id: 'seg-24', speaker: 'Sarah', startTime: 149.7, endTime: 157.0, text: "Alignment is the central challenge. We want models that are helpful, honest, and harmless. The current approach is RLHF, reinforcement learning with human feedback." },
    { id: 'seg-25', speaker: 'Sarah', startTime: 157.2, endTime: 164.5, text: "But RLHF has limitations. Human raters can introduce their own biases, and it's hard to cover every possible failure mode with a finite feedback dataset." },
    { id: 'seg-26', speaker: 'Marcus', startTime: 164.7, endTime: 173.0, text: "This is why open source matters for safety too. When thousands of researchers can red-team a model, you find edge cases that a closed lab would miss entirely." },
    { id: 'seg-27', speaker: 'Host', startTime: 173.2, endTime: 179.0, text: "Let's look at practical applications. What industries do you think will be most transformed by LLMs in the next five years?" },
    { id: 'seg-28', speaker: 'Sarah', startTime: 179.2, endTime: 187.0, text: "Healthcare stands out to me. LLMs can already parse medical literature, assist with diagnosis, and help doctors stay current with the latest research." },
    { id: 'seg-29', speaker: 'Sarah', startTime: 187.2, endTime: 194.0, text: "Legal is another big one. Contract review, case law research, and document summarization are all tasks where LLMs can dramatically reduce hours of work." },
    { id: 'seg-30', speaker: 'Marcus', startTime: 194.2, endTime: 202.0, text: "Education is the one I'm most excited about. Personalized tutoring that adapts to each student's learning style could genuinely democratize access to quality education." },
    { id: 'seg-31', speaker: 'Marcus', startTime: 202.2, endTime: 210.0, text: "And software development, obviously. Copilot and similar tools are just the beginning. I think we'll see AI that can handle entire feature requests end-to-end." },
    { id: 'seg-32', speaker: 'Host', startTime: 210.2, endTime: 217.0, text: "That's a good segue to our final topic. Are we heading toward AGI, artificial general intelligence, or is that still science fiction?" },
    { id: 'seg-33', speaker: 'Sarah', startTime: 217.2, endTime: 225.0, text: "I'm cautious about the AGI timeline. Current models are incredibly capable but still fundamentally pattern matchers. They don't truly reason or have persistent memory." },
    { id: 'seg-34', speaker: 'Sarah', startTime: 225.2, endTime: 234.0, text: "That said, the pace of progress has exceeded most predictions. I wouldn't rule out systems that approach AGI-like capabilities within a decade, especially with agentic architectures." },
    { id: 'seg-35', speaker: 'Marcus', startTime: 234.2, endTime: 244.0, text: "I'm slightly more optimistic. Give these models the ability to use tools, search the web, run code, and maintain long-term memory, and they start looking a lot more like AGI components." },
    { id: 'seg-36', speaker: 'Marcus', startTime: 244.2, endTime: 253.0, text: "The key missing piece is autonomous action and self-directed learning. Once a model can set its own sub-goals and iterate on its own mistakes, we're in a different paradigm." },
    { id: 'seg-37', speaker: 'Host', startTime: 253.2, endTime: 261.0, text: "Fascinating. Before we wrap up, any final thoughts or predictions you'd like to share with our listeners?" },
    { id: 'seg-38', speaker: 'Sarah', startTime: 261.2, endTime: 270.0, text: "I'd say this: the next five years will be defined not by who has the biggest model, but by who builds the best product around these models. The technology is the easy part now." },
    { id: 'seg-39', speaker: 'Marcus', startTime: 270.2, endTime: 277.0, text: "My advice to developers: learn the open source ecosystem deeply. The ability to fine-tune and deploy models will be as fundamental as knowing how to use a database." },
    { id: 'seg-40', speaker: 'Host', startTime: 277.2, endTime: 287.4, text: "Thank you both for an incredible conversation. To our listeners, catch us next week when we explore the intersection of AI and robotics. I'm Alex Chen, signing off." },
  ],
  tableOfContents: [
    {
      id: 'toc-1', title: 'Introduction', level: 1, segmentIds: ['seg-1', 'seg-2', 'seg-3', 'seg-4'],
      summary: 'Host Alex Chen introduces the episode topic on large language models and welcomes guests Dr. Sarah Klein from DeepAI Labs and Marcus Webb from OpenSourceAI.',
      children: [],
    },
    {
      id: 'toc-2', title: 'How LLMs Work', level: 1, segmentIds: ['seg-5', 'seg-6', 'seg-7', 'seg-8', 'seg-9', 'seg-10', 'seg-11'],
      summary: 'Dr. Klein explains that LLMs function as prediction engines trained on vast text corpora. The critical innovation is the transformer architecture, which uses attention mechanisms to understand context across long text passages.',
      children: [
        {
          id: 'toc-2a', title: 'Transformer Architecture', level: 2, segmentIds: ['seg-6', 'seg-7'],
          summary: 'The transformer enables LLMs to understand long-range context by computing relevance scores between every token pair in a sequence, replacing older sequential architectures like RNNs.',
          children: [],
        },
        {
          id: 'toc-2b', title: 'Attention Mechanism', level: 2, segmentIds: ['seg-8', 'seg-9', 'seg-10', 'seg-11'],
          summary: 'The attention mechanism weights words by importance, similar to how human brains process text. Marcus adds that it allows the transformer to evaluate entire context simultaneously, unlike sequential RNNs.',
          children: [],
        },
      ],
    },
    {
      id: 'toc-3', title: 'Open Source Movement', level: 1, segmentIds: ['seg-12', 'seg-13', 'seg-14', 'seg-15'],
      summary: 'Marcus explains that open source models provide benefits in transparency for bias auditing, data privacy by enabling local inference, and they have become competitive with proprietary models through community development.',
      children: [
        {
          id: 'toc-3a', title: 'Transparency and Audit', level: 2, segmentIds: ['seg-13'],
          summary: 'Open weights enable researchers to audit models for hidden biases and safety concerns that would be inaccessible in closed models.',
          children: [],
        },
        {
          id: 'toc-3b', title: 'Practical Benefits', level: 2, segmentIds: ['seg-14', 'seg-15'],
          summary: 'Local inference avoids sharing proprietary data with third-party APIs, and open source models like Llama, Mistral, and Qwen now match proprietary systems on many benchmarks.',
          children: [],
        },
      ],
    },
    {
      id: 'toc-4', title: 'Future of Open vs. Closed Models', level: 1, segmentIds: ['seg-16', 'seg-17', 'seg-18'],
      summary: 'Dr. Klein predicts convergence between open and closed approaches with frontier models pushing boundaries and open source quickly catching up. She emphasizes that efficient, smaller models running locally will be more transformative than API-only models.',
      children: [],
    },
    {
      id: 'toc-5', title: 'Computational Costs and Efficiency', level: 1, segmentIds: ['seg-19', 'seg-20', 'seg-21', 'seg-22'],
      summary: 'Discussion of training costs ($100M+ for GPT-4) and how techniques like quantization (4-8x reduction), pruning, and distillation are making models more economically viable. Inference optimization techniques like speculative decoding further reduce costs.',
      children: [
        {
          id: 'toc-5a', title: 'Training Costs', level: 2, segmentIds: ['seg-19', 'seg-20'],
          summary: 'Training frontier models costs over one hundred million dollars, raising sustainability concerns, but hardware and training techniques are rapidly improving.',
          children: [],
        },
        {
          id: 'toc-5b', title: 'Optimization Techniques', level: 2, segmentIds: ['seg-21', 'seg-22'],
          summary: 'Quantization, pruning, and knowledge distillation reduce model sizes by 4x-8x. For inference, speculative decoding and continuous batching significantly cut costs.',
          children: [],
        },
      ],
    },
    {
      id: 'toc-6', title: 'Safety and Alignment', level: 1, segmentIds: ['seg-23', 'seg-24', 'seg-25', 'seg-26'],
      summary: 'The panel discusses model alignment using RLHF and its limitations including human rater bias. Marcus argues open source enables broader red-teaming to discover edge cases that closed labs might miss.',
      children: [
        {
          id: 'toc-6a', title: 'RLHF Approach', level: 2, segmentIds: ['seg-24', 'seg-25'],
          summary: 'Reinforcement learning with human feedback is the current alignment standard, but faces challenges with finite feedback datasets and rater-introduced biases.',
          children: [],
        },
        {
          id: 'toc-6b', title: 'Open Source Safety', level: 2, segmentIds: ['seg-26'],
          summary: 'Open source models allow broader red-teaming by thousands of researchers, finding edge cases that closed labs would miss and improving safety outcomes.',
          children: [],
        },
      ],
    },
    {
      id: 'toc-7', title: 'Industry Applications', level: 1, segmentIds: ['seg-27', 'seg-28', 'seg-29', 'seg-30', 'seg-31'],
      summary: 'The guests identify four key industries for LLM transformation: healthcare (diagnosis and research assistance), legal (contract review and case research), education (personalized tutoring), and software development (AI-assisted end-to-end feature creation).',
      children: [
        {
          id: 'toc-7a', title: 'Healthcare and Legal', level: 2, segmentIds: ['seg-28', 'seg-29'],
          summary: 'LLMs assist with medical literature parsing, diagnosis support, legal contract review, case law research, and document summarization.',
          children: [],
        },
        {
          id: 'toc-7b', title: 'Education and Software', level: 2, segmentIds: ['seg-30', 'seg-31'],
          summary: 'Personalized tutoring can democratize education, while AI tools like Copilot will evolve into systems handling entire feature requests end-to-end.',
          children: [],
        },
      ],
    },
    {
      id: 'toc-8', title: 'The Path to AGI', level: 1, segmentIds: ['seg-32', 'seg-33', 'seg-34', 'seg-35', 'seg-36'],
      summary: 'Dr. Klein is cautious about AGI timelines, noting models lack true reasoning and persistent memory. Marcus is more optimistic, envisioning AGI components when models gain autonomous action and self-directed learning capabilities.',
      children: [
        {
          id: 'toc-8a', title: 'Current Limitations', level: 2, segmentIds: ['seg-33'],
          summary: 'Dr. Klein argues current models are fundamentally pattern matchers that do not truly reason or have persistent memory capabilities.',
          children: [],
        },
        {
          id: 'toc-8b', title: 'Near-term Possibilities', level: 2, segmentIds: ['seg-34', 'seg-35', 'seg-36'],
          summary: 'Both guests agree that tool use, web access, code execution, and self-directed goal-setting could create AGI-like capabilities within a decade, representing a paradigm shift.',
          children: [],
        },
      ],
    },
    {
      id: 'toc-9', title: 'Closing Thoughts', level: 1, segmentIds: ['seg-37', 'seg-38', 'seg-39', 'seg-40'],
      summary: 'Sarah emphasizes product development over model size as the key differentiator. Marcus advises developers to master open source model deployment. Alex closes the episode and previews next week\'s AI and robotics topic.',
      children: [],
    },
  ],
}

export const processingProject: Project = {
  id: 'processing-1',
  title: 'Quantum Computing Demystified',
  status: 'processing',
  duration: 0,
  transcript: [],
  tableOfContents: [],
  createdAt: '2026-05-17T08:15:00Z',
}

export const projects: Project[] = [completedProject, processingProject]

export function getProject(id: string): Project | undefined {
  return projects.find(p => p.id === id)
}
