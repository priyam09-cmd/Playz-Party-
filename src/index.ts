import {Client,GatewayIntentBits,Events,ActivityType} from "discord.js";
import {env} from "./config/env.js";
import {handleButton,handleCommand} from "./commands/handler.js";
const client=new Client({intents:[GatewayIntentBits.Guilds,GatewayIntentBits.GuildVoiceStates]});
client.once(Events.ClientReady,ready=>{console.log(`PLAYZ PARTY online as ${ready.user.tag}`);ready.user.setActivity(env.BOT_ACTIVITY,{type:ActivityType.Listening});});
client.on(Events.InteractionCreate,async interaction=>{try{if(interaction.isChatInputCommand())await handleCommand(interaction);else if(interaction.isButton())await handleButton(interaction);}catch(error){console.error("Interaction error:",error);const message="Something went wrong. Please try again.";if(interaction.isRepliable()){if(interaction.replied||interaction.deferred)await interaction.followUp({content:message,ephemeral:true}).catch(()=>{});else await interaction.reply({content:message,ephemeral:true}).catch(()=>{});}}});
process.on("unhandledRejection",error=>console.error("Unhandled rejection:",error));
await client.login(env.DISCORD_TOKEN);
