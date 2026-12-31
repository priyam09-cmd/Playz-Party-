import {describe,expect,it} from "vitest";
import {MusicQueue} from "../src/music/queue.js";
const a={title:"A",url:"https://example.com/a.mp3",requestedBy:"test"},b={title:"B",url:"https://example.com/b.mp3",requestedBy:"test"};
describe("MusicQueue",()=>{it("adds and returns tracks FIFO",()=>{const q=new MusicQueue();q.add(a);q.add(b);expect(q.next()).toEqual(a);expect(q.next()).toEqual(b);});it("removes by zero-based index",()=>{const q=new MusicQueue();q.add(a);q.add(b);expect(q.remove(1)).toEqual(b);expect(q.size).toBe(1);});it("repeats current track in track loop mode",()=>{const q=new MusicQueue();q.loop="track";expect(q.next(a)).toEqual(a);});it("clears upcoming tracks",()=>{const q=new MusicQueue();q.add(a);q.clear();expect(q.size).toBe(0);});});
