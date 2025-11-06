import { Client } from 'discord.js'
import { Core } from '#libs'

export default class Bot {
	constructor(){
		this.client = new Client({
			intents: []
		})
		this.token = process.env.TOKEN
		this.botId = process.env.BOT_ID
	}
	async run(){
		const core = new Core(this.client, this.token, this.botId)
		await core.loaders()
		await core.connect()

		return core
	}
}






