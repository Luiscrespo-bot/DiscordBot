import OpenAI from "openai";
import fs from "fs/promises";
import fetch from "node-fetch"; // for downloading attachments
import { Client, GatewayIntentBits, AttachmentBuilder } from "discord.js";
import "dotenv/config"; // loads .env
import { generateImage, analyzeImage } from "./src/services/geminiService.js";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
});

/** Helper to download a Discord attachment as a Buffer */
async function downloadAttachment(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to download attachment: ${response.statusText}`);
  return Buffer.from(await response.arrayBuffer());
}

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith("!")) return;

  // --------------------------------------------------------------
  // !ai – default chat behavior (unchanged, placeholder)
  // --------------------------------------------------------------
  if (message.content.startsWith("!ai")) {
    const parts = message.content.trim().split(/\s+/);
    // Detect sub‑command "analyze"
    if (parts.length >= 2 && parts[1].toLowerCase() === "analyze") {
      // !ai analyze <prompt>
      const prompt = parts.slice(2).join(" ");
      if (!prompt) {
        return message.reply("❓ Por favor, incluye un prompt después de `!ai analyze`.");
      }
      // We expect an image attachment
      const attachment = message.attachments.first();
      if (!attachment) {
        return message.reply("⚠️ Necesito una imagen adjunta para analizar. Usa la función de adjuntar archivo de Discord.");
      }
      try {
        const imageBuffer = await downloadAttachment(attachment.url);
        // Save temporarily to disk (required by our service that reads from path)
        const tempPath = `./tmp_${Date.now()}_${attachment.name}`;
        await fs.writeFile(tempPath, imageBuffer);
        const analysis = await analyzeImage(tempPath, prompt);
        // Clean up temp file
        await fs.unlink(tempPath);
        return message.reply({ content: `🖼️ Análisis de la imagen:
${analysis}` });
      } catch (err) {
        console.error("Image analysis error:", err);
        return message.reply("⚠️ Error al analizar la imagen. Revisa los logs del bot.");
      }
    }
    // If not an "analyze" sub‑command, fall back to original chat (placeholder)
    const userPrompt = message.content.replace(/^!ai\s*/, "").trim();
    if (!userPrompt) return; // nothing to do
    // Aquí iría tu lógica de chat con Gemini (no incluida para brevedad)
    return; // placeholder
  }

  // --------------------------------------------------------------
  // !img – generar imágenes (ya implementado antes)
  // --------------------------------------------------------------
  if (message.content.startsWith("!img")) {
    const prompt = message.content.replace(/^!img\s+/, "").trim();
    if (!prompt) return message.reply("❓ Necesito un prompt para crear la imagen. Ejemplo: `!img un gato astronauta`.");
    try {
      const images = await generateImage(prompt);
      const b64 = images[0].b64Json;
      const buffer = Buffer.from(b64, "base64");
      const attachment = new AttachmentBuilder(buffer, { name: "gemini_image.png" });
      await message.reply({ content: `🖼️ Imagen generada para: **${prompt}**`, files: [attachment] });
    } catch (err) {
      console.error("Error generando imagen:", err);
      await message.reply("⚠️ Hubo un problema al generar la imagen. Revisa los logs del bot.");
    }
    return;
  }

  // --------------------------------------------------------------
  // Otros comandos no reconocidos
  // --------------------------------------------------------------
  await message.reply(
    "🤔 Comando no reconocido. Usa `!ai <texto>` para chat, `!ai analyze <prompt>` con imagen adjunta para análisis, o `!img <prompt>` para generar imágenes."
  );
});

client.login(process.env.DISCORD_TOKEN);
