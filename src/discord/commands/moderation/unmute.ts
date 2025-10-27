import { createCommand } from "#base";
import { ChatInputCommandInteraction, EmbedBuilder, PermissionFlagsBits, GuildMember } from "discord.js";

createCommand({
    name: "unmute",
    description: "Unmute a member.",
    defaultMemberPermissions: PermissionFlagsBits.ModerateMembers,
    options: [
        { name: "target", type: 6, description: "The member to unmute", required: true },
    ],
    async run(interaction: ChatInputCommandInteraction) {
        const targetMember = interaction.options.getMember("target") as GuildMember;

        if (!targetMember) {
            await interaction.reply({ content: "Member not found.", ephemeral: true });
            return;
        }

        try {
            await targetMember.timeout(null);
            const embed = new EmbedBuilder()
                .setTitle("Member Unmuted")
                .setDescription(`${targetMember.user.tag} has been unmuted.`)
                .setColor("Green")
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch {
            await interaction.reply({ content: "I can't unmute this member.", ephemeral: true });
        }
    },
});
