import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { BotService } from "./bot.service";
import { BotUpdate } from "./bot.update";
import { UserService } from "./user/user.service";
import { UserUpdate } from "./user/user.update";
import { User } from "./models/user.model";

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [BotService, UserService, BotUpdate, UserUpdate,],
})
export class BotModule {}
