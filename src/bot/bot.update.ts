import { Action, Command, Ctx, Help, Start, Update } from "nestjs-telegraf";
import type { AppContext } from "./context/app-context.interface.js";

@Update()
export class BotUpdate {
@Start()
  async onStart(@Ctx() ctx: AppContext) {
    await ctx.reply(
      'Привет! Я бот-рецептник 🍳\n\n' +
        '/recipes — мои рецепты\n' +
        '/add — добавить рецепт\n' +
        '/help — список команд',
    );
  }

  @Help()
  async onHelp(@Ctx() ctx: AppContext) {
    await ctx.reply('Список команд: /start, /recipes, /add, /help');
  }

//   @Command('recipes')
//   async onRecipes(@Ctx() ctx: AppContext) {
//     const recipes = await ctx.botService.getRecipes(ctx.from.id);
//     await ctx.reply(recipes.length ? recipes.join('\n') : 'Пока пусто — добавь первый рецепт через /add');
//   }

//   @Action(/recipe_\d+/)
//   async onRecipeAction(@Ctx() ctx: AppContext) {
//     const id = Number(ctx.match[0].split('_')[1]);
//     // показать карточку рецепта с кнопками
//   }
}