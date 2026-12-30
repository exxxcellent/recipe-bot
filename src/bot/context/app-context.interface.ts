import { Context } from 'telegraf';
import { BotService } from '../bot.service.js';

export interface AppContext extends Context {
  botService: BotService;
}