import { SlashCommandBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Ping command, replies with pong.'),
  permissions: {
    roles: ['1536877035501391912']
  },
  async execute(client, interaction) {
    await interaction.reply('Pong! 🏓');
  },
};
