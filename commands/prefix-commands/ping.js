import { EmbedBuilder } from 'discord.js';

export default {
  name: 'ping',
  description: 'Example command, ping.',
  permissions: {
    roles: ['1536877035501391912']
  },
  async execute(client, message, args) {
    try {
	    message.reply("pong");  
    } catch (err) {
      console.error('error: ', err);
    }
  },
};
