import {REST,Routes} from "discord.js";
import {env} from "./config/env.js";
import {commandJson} from "./commands/definitions.js";
const rest=new REST({version:"10"}).setToken(env.DISCORD_TOKEN);
const route=env.DISCORD_GUILD_ID?Routes.applicationGuildCommands(env.DISCORD_CLIENT_ID,env.DISCORD_GUILD_ID):Routes.applicationCommands(env.DISCORD_CLIENT_ID);
await rest.put(route,{body:commandJson});
console.log(`Registered ${commandJson.length} slash commands.`);
