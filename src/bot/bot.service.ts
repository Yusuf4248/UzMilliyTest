import { Injectable } from "@nestjs/common";
import { InjectBot } from "nestjs-telegraf";
import { Telegraf, Context } from "telegraf";
import { BOT_NAME } from "../app.constants";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./models/user.model";
import { Repository } from "typeorm";

@Injectable()
export class BotService {
  constructor(
    @InjectBot(BOT_NAME) private readonly bot: Telegraf,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>
  ) {}

  async start(ctx: Context) {
    const userId = ctx.from!.id;
    const channel = "@azizbek_bariyev_life";
    try {
      const member = await this.bot.telegram.getChatMember(channel, userId);
      if (["member", "administrator", "creator"].includes(member.status)) {
        const user = await this.userRepository.findOne({
          where: {
            id_telegram: userId,
          },
        });
        if (!user) {
          await ctx.reply("Iltimos, ismingiz va familiyangizni kiriting:");
        } else {
          await ctx.replyWithHTML(
            `Assalomu alaykum! 👋 Azizbek Bariyev\n📋 Test ishlash uchun pastdagi tugmani bosing:`,
            {
              reply_markup: {
                inline_keyboard: [
                  [
                    {
                      text: "Testni boshlash",
                      callback_data: "test",
                    },
                  ],
                  [
                    {
                      text: "Natijani ko'rish",
                      callback_data: "result",
                    },
                    {
                      text: "Test tahlili",
                      callback_data: "analysis",
                    },
                  ],
                  [
                    {
                      text: "Ismingizni o'zgartirish",
                      callback_data: "change_name",
                    },
                  ],
                ],
              },
            }
          );
        }
      } else {
        await ctx.replyWithHTML(
          `❗️ Botdan foydalanish uchun quydagi kanalga a'zo bo'ling:`,
          {
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: "🔗 Kanalga obuna bo'ling",
                    url: "https://t.me/azizbek_bariyev_life",
                  },
                ],
                [
                  {
                    text: "✅ Tekshirish",
                    callback_data: "check",
                  },
                ],
              ],
            },
          }
        );
      }
    } catch (error) {
      console.log(error);
    }
  }

  async check(ctx: Context) {
    const userId = ctx.from!.id;
    const channel = "@azizbek_bariyev_life";
    try {
      const member = await this.bot.telegram.getChatMember(channel, userId);
      if (["member", "administrator", "creator"].includes(member.status)) {
        await ctx.reply(
          "✅ Kanal ga a'zo bo'ldingiz! Endi botdan foydalanishingiz mumkin.Iltimos /start buyrug'ini bosing"
        );
      } else {
        await ctx.answerCbQuery("❗️ Siz hali kanalga obuna bo‘lmagansiz!");
      }
    } catch (error) {
      console.log(error);
    }
  }
}
