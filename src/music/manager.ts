import type { Guild } from "discord.js";
import { GuildMusicPlayer } from "./player.js";

class MusicManager {
  private players = new Map<string, GuildMusicPlayer>();
  get(guild: Guild): GuildMusicPlayer {
    let player = this.players.get(guild.id);
    if (!player) {
      player = new GuildMusicPlayer(guild);
      this.players.set(guild.id, player);
    }
    return player;
  }
  remove(guildId: string): void { this.players.delete(guildId); }
}
export const musicManager = new MusicManager();
