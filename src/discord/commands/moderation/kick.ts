import { createCommand } from "#base";
import { ChatInputCommandInteraction, EmbedBuilder, GuildMember, PermissionFlagsBits } from "discord.js";

createCommand({
    name: "kick",
    description: "Kick a member from the server.",
    defaultMemberPermissions: PermissionFlagsBits.KickMembers,
    options: [
        { name: "target", type: 6, description: "The member to kick", required: true },
        { name: "reason", type: 3, description: "Reason for kicking", required: false },
    ],
    async run(interaction: ChatInputCommandInteraction) {
        if (!interaction.guild) {
            await interaction.reply({ content: "This command only works in servers.", ephemeral: true });
            return;
        }

        const targetMember = interaction.options.getMember("target") as GuildMember;
        const reason = interaction.options.getString("reason") ?? "No reason provided.";

        if (!targetMember) {
            await interaction.reply({ content: "Member not found.", ephemeral: true });
            return;
        }

        if (!interaction.memberPermissions?.has(PermissionFlagsBits.KickMembers)) {
            await interaction.reply({ content: "You don't have permission to kick members.", ephemeral: true });
            return;
        }

        if (targetMember.roles.highest.position >= (interaction.member as GuildMember).roles.highest.position) {
            await interaction.reply({ content: "You can't kick someone with equal or higher role.", ephemeral: true });
            return;
        }

        try {
            await targetMember.kick(reason);
            const embed = new EmbedBuilder()
                .setTitle("Member Kicked")
                .setDescription(`${targetMember.user.tag} was kicked.`)
                .addFields({ name: "Reason", value: reason })
                .setColor("Orange")
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch {
            await interaction.reply({ content: "I can't kick this member.", ephemeral: true });
        }
    },
});
