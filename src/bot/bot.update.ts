import { BotService } from "./bot.service";
import { Action, Ctx, Start, Update } from "nestjs-telegraf";
import { Context } from "telegraf";

@Update()
export class BotUpdate {
  constructor(private readonly botService: BotService) {}

  @Start()
  async start(@Ctx() ctx: Context) {
    await this.botService.start(ctx);
  }

  @Action("check")
  async check(@Ctx() ctx: Context) {
    return this.botService.check(ctx);
  }
}
