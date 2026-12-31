export interface Track {
  title: string;
  url: string;
  requestedBy: string;
  duration?: string;
}

export type LoopMode = "off" | "track" | "queue";
