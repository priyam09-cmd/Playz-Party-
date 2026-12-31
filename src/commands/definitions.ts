import { SlashCommandBuilder } from "discord.js";
export const commands = [
 new SlashCommandBuilder().setName("play").setDescription("Play an authorized direct audio URL").addStringOption(o=>o.setName("url").setDescription("Direct audio file URL").setRequired(true)),
 new SlashCommandBuilder().setName("pause").setDescription("Pause playback"),
 new SlashCommandBuilder().setName("resume").setDescription("Resume playback"),
 new SlashCommandBuilder().setName("skip").setDescription("Skip the current track"),
 new SlashCommandBuilder().setName("stop").setDescription("Stop playback and clear queue"),
 new SlashCommandBuilder().setName("queue").setDescription("Show the upcoming queue"),
 new SlashCommandBuilder().setName("nowplaying").setDescription("Show the current track"),
 new SlashCommandBuilder().setName("volume").setDescription("Set volume").addIntegerOption(o=>o.setName("percent").setDescription("0–100").setMinValue(0).setMaxValue(100).setRequired(true)),
 new SlashCommandBuilder().setName("shuffle").setDescription("Shuffle the queue"),
 new SlashCommandBuilder().setName("loop").setDescription("Set loop mode").addStringOption(o=>o.setName("mode").setDescription("Loop mode").setRequired(true).addChoices({name:"Off",value:"off"},{name:"Track",value:"track"},{name:"Queue",value:"queue"})),
 new SlashCommandBuilder().setName("remove").setDescription("Remove a queued track").addIntegerOption(o=>o.setName("position").setDescription("Queue position (starts at 1)").setMinValue(1).setRequired(true)),
 new SlashCommandBuilder().setName("join").setDescription("Join your voice channel"),
 new SlashCommandBuilder().setName("leave").setDescription("Leave voice and clear the queue")
];
export const commandJson=commands.map(command=>command.toJSON());
