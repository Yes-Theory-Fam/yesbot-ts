import { ActivityCleanCron } from "./programs/activity/controller/activity-clean.cron.js";
import { Client } from "discord.js";
import { RoleResetCron } from "./programs/nitro-colors/roles-reset.js";

export class LoadCron {
  private static loadCronInstance: LoadCron;

  private constructor(private bot: Client) {
    LoadCron.initActivityCron();
    this.initNitroRolesCron();
  }

  public static init(bot: Client) {
    if (!LoadCron.loadCronInstance) {
      LoadCron.loadCronInstance = new LoadCron(bot);
    }
  }

  private static initActivityCron() {
    ActivityCleanCron.init();
  }

  private initNitroRolesCron() {
    RoleResetCron.init();
  }
}
