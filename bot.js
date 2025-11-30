import "dotenv/config";

import { Client } from "discord.js";

import { Core } from "#libs";
import { itentsAll } from "#helpers";
import { Database } from "#config";

export default class Bot {
  constructor() {
    this.client = new Client({
      intents: itentsAll(),
    });
    this.token = process.env.TOKEN;
    this.botId = process.env.BOT_ID;
    this.db = new Database();
  }
  async run() {
    const core = new Core(this.client, this.token, this.botId);
    await core.loaders();
    await core.connect();

    this.db.connect();

    return core;
  }
}
