import { Injectable, Logger } from '@nestjs/common';
import { InjectBot } from 'nestjs-telegraf';
import { Telegraf, Context } from 'telegraf';

@Injectable()
export class BotService {
    private readonly logger = new Logger(BotService.name);

  constructor(@InjectBot() private readonly bot: Telegraf<Context>) {}

  async sendMessage(chatId: number, text: string) {
    try {
      await this.bot.telegram.sendMessage(chatId, text, { parse_mode: 'HTML' });
    } catch (e) {
      this.logger.error(`Не удалось отправить сообщение в ${chatId}`, e);
    }
  }
}
