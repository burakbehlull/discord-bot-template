import { Events } from 'discord.js';
import "dotenv/config"
import PermissionsManager from '../managers/permissionsManager.js';

export default {
  name: Events.MessageCreate, 
  async execute(client, message) {
    const prefix = process.env.PREFIX
	
	if(message.author.bot) return
	

    if (!message.content.startsWith(prefix)) return;

    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.prefixCommands.get(commandName) || 
                    client.prefixCommands.find(cmd => cmd.aliases && cmd.aliases.includes(commandName));

    if (!command) return;

    const permManager = new PermissionsManager(message);
    const hasPermission = await permManager.control(command.permissions);

    if (!hasPermission) {
      return message.reply('❌ Bu komutu kullanmak için yetkiniz yetersiz!');
    }

    try {
      await command.execute(client, message, args);
    } catch (error) {
      console.error(`❌ Error executing command: ${commandName}`, error);
      message.channel.send('❌ There was an error executing that command.');
    }
  },
};
