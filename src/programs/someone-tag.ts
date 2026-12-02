import {
  ChatInputCommandInteraction,
  ApplicationCommandOptionType,
  MessageFlagsBitField,
} from "discord.js";
import {
  Command,
  CommandHandler,
  DiscordEvent,
} from "../event-distribution/index.js";

@Command({
  event: DiscordEvent.SLASH_COMMAND,
  root: "someone",
  description: "Ping a random member.",
  options: [
    {
      type: ApplicationCommandOptionType.Boolean,
      name: "online",
      description: "If true, ensures the pinged member is online.",
      required: false,
    },
  ],
})
class SomeoneTag implements CommandHandler<DiscordEvent.SLASH_COMMAND> {
  async handle(interaction: ChatInputCommandInteraction): Promise<void> {
    await interaction.reply({
      content:
        "This command is now inactive, because it requires privileged intents.",
      flags: MessageFlagsBitField.Flags.Ephemeral,
    });
  }
}
