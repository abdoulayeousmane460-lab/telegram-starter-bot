export function registerCommands(bot) {
  bot.command("start", (ctx) =>
    ctx.reply(
      "👋 Bienvenue sur AbdelR9save vidéo.\n\n" +
      "Envoie-moi le lien d’une vidéo TikTok que tu as le droit de télécharger."
    )
  )

  bot.command("help", (ctx) =>
    ctx.reply(
      "📥 Envoie simplement un lien TikTok.\n" +
      "Exemple : https://www.tiktok.com/@utilisateur/video/..."
    )
  )

  bot.on("message:text", async (ctx) => {
    const text = ctx.message.text.trim()

    if (
      text.includes("tiktok.com/") ||
      text.includes("vm.tiktok.com/") ||
      text.includes("vt.tiktok.com/")
    ) {
      await ctx.reply(
        "✅ Lien TikTok détecté.\n\n" +
        "⏳ Le téléchargement sera ajouté à l’étape suivante."
      )
      return
    }

    await ctx.reply("❌ Envoie-moi un lien TikTok valide.")
  })
}
