export interface WordTimestamp {
  word: string;
  start: number;
  end: number;
}

export interface TranscriptSegment {
  id: string;
  speaker?: string;
  startTime: number;
  endTime: number;
  text: string;
  words?: WordTimestamp[];
}

export interface ToCNode {
  id: string;
  title: string;
  level: number;
  segmentIds: string[];
  summary: string;
  children: ToCNode[];
}

export interface Project {
  id: string;
  title: string;
  status: 'processing' | 'completed' | 'failed';
  audioUrl?: string;
  duration: number;
  transcript: TranscriptSegment[];
  tableOfContents: ToCNode[];
  createdAt: string;
}

export type PipelineStage = 'upload' | 'transcribe' | 'structure' | 'summarize' | 'complete' | 'failed';
