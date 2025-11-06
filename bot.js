import { Client } from 'discord.js'
import { Base } from '#libs'

export default class Bot {
	constructor(){
		this.client = new Client()
	}
	async render(){
		const base = new Base(client)
		await base.loaders()
		await base.connect()
	}	
}






