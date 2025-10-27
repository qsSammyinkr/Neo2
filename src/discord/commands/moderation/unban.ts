import { createCommand } from "#base";
import { ChatInputCommandInteraction, EmbedBuilder, PermissionFlagsBits, UserResolvable } from "discord.js";

createCommand({
    name: "unban",
    description: "Unban a member from the server.",
    defaultMemberPermissions: PermissionFlagsBits.BanMembers,
    options: [
        { name: "user_id", type: 3, description: "The ID of the user to unban", required: true },
        { name: "reason", type: 3, description: "Reason for unbanning", required: false },
    ],
    async run(interaction: ChatInputCommandInteraction) {
        if (!interaction.guild) {
            await interaction.reply({ content: "This command only works in servers.", ephemeral: true });
            return;
        }

        const userId = interaction.options.getString("user_id", true) as UserResolvable;
        const reason = interaction.options.getString("reason") ?? "No reason provided.";

        try {
            await interaction.guild.bans.remove(userId, reason);

            const embed = new EmbedBuilder()
                .setTitle("Member Unbanned")
                .setDescription(`User <@${userId}> has been unbanned.`)
                .addFields({ name: "Reason", value: reason })
                .setColor("Green")
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch {
            await interaction.reply({ content: "I can't unban this user. Check the ID or permissions.", ephemeral: true });
        }
    },
});
