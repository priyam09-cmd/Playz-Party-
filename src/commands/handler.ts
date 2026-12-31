import {ActionRowBuilder,ButtonBuilder,ButtonStyle,EmbedBuilder,type ChatInputCommandInteraction,type GuildMember,type ButtonInteraction} from "discord.js";
import {musicManager} from "../music/manager.js";
import {trackFromUrl,isLikelyAudioUrl} from "../utils/track.js";
function memberChannel(i:ChatInputCommandInteraction){return (i.member as GuildMember).voice.channel;}
function playerFor(i:ChatInputCommandInteraction){if(!i.guild)throw new Error("Server only");return musicManager.get(i.guild);}
function controls(){return new ActionRowBuilder<ButtonBuilder>().addComponents(new ButtonBuilder().setCustomId("music:pause").setLabel("Pause").setStyle(ButtonStyle.Secondary),new ButtonBuilder().setCustomId("music:resume").setLabel("Resume").setStyle(ButtonStyle.Success),new ButtonBuilder().setCustomId("music:skip").setLabel("Skip").setStyle(ButtonStyle.Primary),new ButtonBuilder().setCustomId("music:stop").setLabel("Stop").setStyle(ButtonStyle.Danger));}
export async function handleCommand(i:ChatInputCommandInteraction):Promise<void>{
 if(!i.guild){await i.reply({content:"Use this command in a server.",ephemeral:true});return;}
 const p=playerFor(i),voice=memberChannel(i),name=i.commandName;
 if(name==="join"||name==="play"){
  if(!voice){await i.reply({content:"Join a voice channel first.",ephemeral:true});return;}
  await i.deferReply();try{await p.connect(voice);}catch{await i.editReply("Could not connect. Check Connect and Speak permissions.");return;}
  if(name==="join"){await i.editReply(`Joined **${voice.name}**.`);return;}
  const url=i.options.getString("url",true);
  if(!isLikelyAudioUrl(url)){await i.editReply("Provide a direct audio-file URL ending in MP3, M4A, AAC, OGG, OPUS, WAV, FLAC, or WEBM. Webpage links are not direct streams.");return;}
  try{const t=trackFromUrl(url,i.user.username),started=p.enqueue(t);const e=new EmbedBuilder().setColor(0x5865f2).setTitle(started?"▶️ Now playing":"➕ Added to queue").setDescription(`[${t.title}](${t.url})`).addFields({name:"Requested by",value:i.user.username,inline:true},{name:"Queue",value:`${p.queue.size} upcoming`,inline:true}).setFooter({text:"PLAYZ PARTY • Music together"});await i.editReply({embeds:[e],components:[controls()]});}catch{await i.editReply("Invalid URL. Check it and try again.");}return;
 }
 if(name==="leave"){p.leave();await i.reply("👋 Left the voice channel.");return;}
 if(name==="pause"){await i.reply(p.pause()?"⏸️ Paused.":"Nothing is playing.");return;}
 if(name==="resume"){await i.reply(p.resume()?"▶️ Resumed.":"Nothing is paused.");return;}
 if(name==="skip"){if(!p.current){await i.reply("Nothing is playing.");return;}p.skip();await i.reply("⏭️ Skipped.");return;}
 if(name==="stop"){p.stop();await i.reply("⏹️ Playback stopped and queue cleared.");return;}
 if(name==="nowplaying"){if(!p.current){await i.reply("Nothing is playing.");return;}const e=new EmbedBuilder().setColor(0x5865f2).setTitle("🎵 Now playing").setDescription(`[${p.current.title}](${p.current.url})`).addFields({name:"Requested by",value:p.current.requestedBy,inline:true},{name:"Volume",value:`${Math.round(p.volume*100)}%`,inline:true});await i.reply({embeds:[e],components:[controls()]});return;}
 if(name==="queue"){const tracks=p.queue.upcoming,desc=tracks.length?tracks.slice(0,10).map((t,n)=>`**${n+1}.** [${t.title}](${t.url}) — ${t.requestedBy}`).join("\n"):"The queue is empty.";const e=new EmbedBuilder().setColor(0x5865f2).setTitle("📜 PLAYZ PARTY Queue").setDescription(`${p.current?`**Playing:** [${p.current.title}](${p.current.url})\n\n`:""}${desc}`).setFooter({text:`${tracks.length} upcoming track(s)`});await i.reply({embeds:[e]});return;}
 if(name==="volume"){const n=i.options.getInteger("percent",true);p.setVolume(n);await i.reply(`🔊 Volume set to **${n}%**.`);return;}
 if(name==="shuffle"){p.queue.shuffle();await i.reply("🔀 Queue shuffled.");return;}
 if(name==="loop"){const mode=i.options.getString("mode",true) as "off"|"track"|"queue";p.queue.loop=mode;await i.reply(`🔁 Loop mode: **${mode}**.`);return;}
 if(name==="remove"){const t=p.queue.remove(i.options.getInteger("position",true)-1);await i.reply(t?`Removed **${t.title}**.`:"That queue position does not exist.");}
}
export async function handleButton(i:ButtonInteraction):Promise<void>{
 if(!i.guild){await i.reply({content:"Server only.",ephemeral:true});return;}const p=musicManager.get(i.guild);
 switch(i.customId){case "music:pause":p.pause();await i.reply({content:"⏸️ Pause requested.",ephemeral:true});break;case "music:resume":p.resume();await i.reply({content:"▶️ Resume requested.",ephemeral:true});break;case "music:skip":p.skip();await i.reply({content:"⏭️ Skip requested.",ephemeral:true});break;case "music:stop":p.stop();await i.reply({content:"⏹️ Stopped and cleared.",ephemeral:true});break;}
}
