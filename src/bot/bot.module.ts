import { Module } from "@nestjs/common";
import { BotService } from "./bot.service";
import { BotUpdate } from "./bot.controller";

@Module({
  controllers: [],
  providers: [BotService, BotUpdate],
})
export class BotModule {}
