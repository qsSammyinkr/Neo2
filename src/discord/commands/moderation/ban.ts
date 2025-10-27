import { createCommand } from "#base";
import { ChatInputCommandInteraction, EmbedBuilder, PermissionFlagsBits, GuildMember } from "discord.js";

createCommand({
    name: "ban",
    description: "Ban a member from the server.",
    defaultMemberPermissions: PermissionFlagsBits.BanMembers,
    options: [
        { name: "target", type: 6, description: "The member to ban", required: true },
        { name: "reason", type: 3, description: "Reason for banning", required: false },
    ],
    async run(interaction: ChatInputCommandInteraction) {
        const targetMember = interaction.options.getMember("target") as GuildMember;
        const reason = interaction.options.getString("reason") ?? "No reason provided.";

        if (!targetMember) {
            await interaction.reply({ content: "Member not found.", ephemeral: true });
            return;
        }

        if (!interaction.memberPermissions?.has(PermissionFlagsBits.BanMembers)) {
            await interaction.reply({ content: "You don't have permission to ban members.", ephemeral: true });
            return;
        }

        try {
            await interaction.guild?.members.ban(targetMember, { reason });
            const embed = new EmbedBuilder()
                .setTitle("Member Banned")
                .setDescription(`${targetMember.user.tag} was banned.`)
                .addFields({ name: "Reason", value: reason })
                .setColor("Red")
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch {
            await interaction.reply({ content: "I can't ban this member.", ephemeral: true });
        }
    },
});
