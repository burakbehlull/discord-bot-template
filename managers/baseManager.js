import { ThemeBuilder } from '#libs'

import { AuditLogEvent, PermissionsBitField } from "discord.js"

class Manager {
    constructor(client, options = { action: null, authority: {}, punish: {}, theme: {} }) {
		this.theme = new ThemeBuilder(options.theme?.action ? options.theme?.action : options.action )
		
		this.audit = AuditLogEvent
		this.flags = PermissionsBitField.Flags
    }
}


export default Manager
