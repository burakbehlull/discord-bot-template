class AuthorityManager {
  constructor(client) {
    this.interaction = client?.isChatInputCommand?.() ? client : null;
    this.message = client?.content ? client : null;

    this.user = this.interaction?.user || this.message?.author;
    this.guild = this.interaction?.guild || this.message?.guild;
    this.member = this.interaction?.member || this.message?.member || null;

    this.flags = PermissionsBitField.Flags;
  }

  async checkAuthority(userId, authorities) {
    const action = this.guild;
    let member = action.members.cache.get(userId);

    const result = authorities.map((authority) => {
      const isHasAuthority = member.permissions.has(authority);

      if (isHasAuthority) return true;

      return false;
    });

    return result.includes(true);
  }
  checkMembers(userId, members) {
    if (!members) return false;
    const result = members.some((member) => member === userId);
    return result;
  }
  async checkRoles(userId, roles) {
    const action = this.guild;
    const member = action.members.cache.get(userId);

    const statusPromises = await roles.map(async (role) => {
      const hasRole = await member.roles.cache.has(role);
      return hasRole;
    });

    const status = await Promise.all(statusPromises);

    const hasRoleStatus = status.includes(true);

    return hasRoleStatus;
  }

  async control() {
    let checks = [];
  }
}
