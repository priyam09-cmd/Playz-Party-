import {AudioPlayerStatus,createAudioPlayer,createAudioResource,entersState,getVoiceConnection,joinVoiceChannel,NoSubscriberBehavior,StreamType,VoiceConnectionStatus,type AudioPlayer,type VoiceConnection} from "@discordjs/voice";
import {spawn} from "node:child_process";
import ffmpegPath from "ffmpeg-static";
import type {Guild,VoiceBasedChannel} from "discord.js";
import {MusicQueue} from "./queue.js";
import type {Track} from "./types.js";
export class GuildMusicPlayer{
 readonly queue=new MusicQueue();readonly audio:AudioPlayer=createAudioPlayer({behaviors:{noSubscriber:NoSubscriberBehavior.Pause}});
 connection?:VoiceConnection;current?:Track;volume=0.65;private ffmpeg?:ReturnType<typeof spawn>;private guild:Guild;
 constructor(guild:Guild){this.guild=guild;this.audio.on(AudioPlayerStatus.Idle,()=>{this.cleanup();if(this.current&&this.queue.loop==="track"){void this.playTrack(this.current);return;}const next=this.queue.next(this.current);this.current=next;if(next)void this.playTrack(next);});this.audio.on("error",error=>{console.error(`[${this.guild.id}] Audio error:`,error.message);this.cleanup();const next=this.queue.next();this.current=next;if(next)void this.playTrack(next);});}
 async connect(channel:VoiceBasedChannel):Promise<void>{this.connection=joinVoiceChannel({channelId:channel.id,guildId:channel.guild.id,adapterCreator:channel.guild.voiceAdapterCreator,selfDeaf:true});this.connection.subscribe(this.audio);await entersState(this.connection,VoiceConnectionStatus.Ready,20000);}
 enqueue(track:Track):boolean{if(!this.current&&this.audio.state.status===AudioPlayerStatus.Idle){this.current=track;void this.playTrack(track);return true;}this.queue.add(track);return false;}
 private async playTrack(track:Track):Promise<void>{try{this.cleanup();const binary=ffmpegPath||"ffmpeg";this.ffmpeg=spawn(binary,["-hide_banner","-loglevel","error","-reconnect","1","-reconnect_streamed","1","-reconnect_delay_max","5","-i",track.url,"-vn","-ac","2","-ar","48000","-f","s16le","pipe:1"],{stdio:["ignore","pipe","pipe"]});this.ffmpeg.stderr?.on("data",(chunk:Buffer)=>{const msg=chunk.toString().trim();if(msg)console.error("FFmpeg:",msg);});const resource=createAudioResource(this.ffmpeg.stdout!,{inputType:StreamType.Raw,inlineVolume:true});resource.volume?.setVolume(this.volume);this.audio.play(resource);}catch(error){console.error("Could not start track:",error);this.cleanup();const next=this.queue.next();this.current=next;if(next)void this.playTrack(next);}}
 pause():boolean{return this.audio.pause();}resume():boolean{return this.audio.unpause();}skip():void{if(this.current)this.audio.stop(true);}
 setVolume(value:number):void{this.volume=Math.max(0,Math.min(1,value/100));const state=this.audio.state;if(state.status===AudioPlayerStatus.Playing)state.resource.volume?.setVolume(this.volume);}
 stop():void{this.queue.clear();this.queue.loop="off";this.current=undefined;this.audio.stop(true);this.cleanup();}
 leave():void{this.stop();getVoiceConnection(this.guild.id)?.destroy();this.connection=undefined;}
 private cleanup():void{if(this.ffmpeg&&!this.ffmpeg.killed)this.ffmpeg.kill("SIGKILL");this.ffmpeg=undefined;}
}
