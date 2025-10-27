import { createCommand } from "#base";
import { ChatInputCommandInteraction, EmbedBuilder, PermissionFlagsBits, TextChannel } from "discord.js";

createCommand({
    name: "clear",
    description: "Delete messages in a channel.",
    defaultMemberPermissions: PermissionFlagsBits.ManageMessages,
    options: [
        { name: "amount", type: 4, description: "Number of messages to delete (1-100)", required: true },
    ],
    async run(interaction: ChatInputCommandInteraction) {
        const amount = interaction.options.getInteger("amount", true);

        if (!interaction.channel || !(interaction.channel instanceof TextChannel)) {
            await interaction.reply({ content: "This command works only in text channels.", ephemeral: true });
            return;
        }

        try {
            const messages = await interaction.channel.messages.fetch({ limit: amount });
            await interaction.channel.bulkDelete(messages, true);

            const embed = new EmbedBuilder()
                .setTitle("Messages Deleted")
                .setDescription(`Deleted ${messages.size} messages.`)
                .setColor("Yellow")
                .setTimestamp();

            await interaction.reply({ embeds: [embed], ephemeral: true });
        } catch {
            await interaction.reply({ content: "I can't delete messages.", ephemeral: true });
        }
    },
});
