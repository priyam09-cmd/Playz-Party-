import type { Track, LoopMode } from "./types.js";

export class MusicQueue {
  private tracks: Track[] = [];
  loop: LoopMode = "off";
  get size(): number { return this.tracks.length; }
  get upcoming(): Track[] { return [...this.tracks]; }
  add(track: Track): void { this.tracks.push(track); }
  addMany(tracks: Track[]): void { this.tracks.push(...tracks); }
  next(current?: Track): Track | undefined {
    if (this.loop === "track" && current) return current;
    const track = this.tracks.shift();
    if (track && this.loop === "queue") this.tracks.push(track);
    return track;
  }
  peek(): Track | undefined { return this.tracks[0]; }
  remove(index: number): Track | undefined {
    if (index < 0 || index >= this.tracks.length) return undefined;
    return this.tracks.splice(index, 1)[0];
  }
  clear(): void { this.tracks = []; }
  shuffle(): void {
    for (let i = this.tracks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.tracks[i], this.tracks[j]] = [this.tracks[j]!, this.tracks[i]!];
    }
  }
}
