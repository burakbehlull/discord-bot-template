import { Config } from '#models';
import { PermissionsBitField } from 'discord.js';

class PermissionsManager {
  constructor(data) {
    if (!data) return;
    
    this.interaction = data?.isChatInputCommand?.() ? data : null;
    this.message = data?.content ? data : null;

    this.user = this.interaction?.user || this.message?.author;
    this.guild = this.interaction?.guild || this.message?.guild;
    this.member = this.interaction?.member || this.message?.member || null;

    this.permissionSettings = null;
  }

  async loadSettings() {
    if (!this.guild) return false;

    this.permissionSettings = await Config.findOne({ guildId: this.guild.id });
    if (!this.permissionSettings) {
      this.permissionSettings = {
        isOwners: false,
        owners: [],
        isRole: false,
        roles: [],
        isAuthority: true,
      };
    }
  }

  async control(commandPermissions = {}) {
    if (!this.guild || !this.user) return false;

    await this.loadSettings();

    const isDbOwner = await this.checkDbOwner();
    const isDbRole  = await this.checkDbRoles();

    if (isDbOwner || isDbRole) return true;

    const { authorities = [], user = [], roles = [] } = commandPermissions;

    if (!authorities.length && !user.length && !roles.length) return true;

    const isCustomUser = user.includes(this.user.id);
    const isCustomRole = roles.some(roleId => this.member?.roles?.cache?.has(roleId));
    const isAuthority  = authorities.length > 0 ? this.member?.permissions?.has(authorities) : false;

    if (isCustomUser || isCustomRole || isAuthority) return true;

    return false;
  }

  async checkDbOwner() {
    if (!this.permissionSettings?.isOwners) return false;
    return this.permissionSettings.owners.includes(this.user.id);
  }

  async checkDbRoles() {
    if (!this.permissionSettings?.isRole) return false;
    const dbRoles = this.permissionSettings.roles || [];
    return dbRoles.some(roleId => this.member?.roles?.cache?.has(roleId));
  }
}

export default PermissionsManager;