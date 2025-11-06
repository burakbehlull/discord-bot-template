import { EmbedBuilder } from 'discord.js';

export default {
  name: 'test',
  description: 'Example command, test.',
  async execute(client, message, args) {
    try {
	  message.reply("test")
	  
      
    } catch (err) {
      console.error('error: ', err);
    }
  },
};
