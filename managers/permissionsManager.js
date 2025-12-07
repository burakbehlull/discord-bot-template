import { Config } from '#models';
import { PermissionsBitField } from 'discord.js';


class PermissionsManager {
  constructor(data) {
    if (!data) {
      console.warn('Interaction veya Message belirtilmemiş!');
      return;
    }
	  this.config = config
    this.interaction = data?.isChatInputCommand?.() ? data : null;
    this.message = data?.content ? data : null;

    this.user = this.interaction?.user || this.message?.author;
    this.guild = this.interaction?.guild || this.message?.guild;
    this.member = this.interaction?.member || this.message?.member || null;

    this.flags = PermissionsBitField.Flags;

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

  async control(...authorityFlags) {
    await this.loadSettings();

    const IsRoles = await this.checkRoles();
    const IsOwner = await this.checkOwner();
    const IsAuthority = await this.checkAuthority(authorityFlags);
	
    const checks = [];
    if (this.permissionSettings.isRole) checks.push(IsRoles);
    if (this.permissionSettings.isOwners) checks.push(IsOwner);
    if (this.permissionSettings.isAuthority) checks.push(IsAuthority);

    return checks.includes(true);
  }

  async checkOwner() {
    if (!this.permissionSettings || !this.permissionSettings.isOwners) return false;

    const userId = this.user?.id;
    return this.permissionSettings.owners.includes(userId);
  }

  async checkRoles() {
    if (!this.permissionSettings || !this.permissionSettings.isRole) return false;
    if (!this.guild || !this.user) return false;

    let member = this.guild.members.cache.get(this.user.id);
    if (!member) {
      member = await this.guild.members.fetch(this.user.id).catch(() => null);
    }
    if (!member) return false;

    const roles = this.permissionSettings.roles || [];
    return roles.some(roleId => member.roles.cache.has(roleId));
  }

  async checkAuthority(...authorities) {
    if (!this.permissionSettings || !this.permissionSettings.isAuthority) return false;
    if (!authorities.length) return false;

    return this.member?.permissions?.has(authorities);
  }
  
  async checkGuildOwner() {
    if (!this.guild || !this.user) return false;
    return this.guild.ownerId === this.user.id;
  }
  
  async checkOwnerIds(...userIds) {
    if (!this.guild || !this.user) return false;
    return userIds.includes(this.user.id) ?? false
  }
}

export default PermissionsManager;
