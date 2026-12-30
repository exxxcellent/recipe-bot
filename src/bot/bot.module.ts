import { Module } from '@nestjs/common';
import { BotService } from './bot.service.js';
import { BotUpdate } from './bot.update.js';

@Module({
    providers: [BotService, BotUpdate],
    exports: [BotService],
})
export class BotModule {}
