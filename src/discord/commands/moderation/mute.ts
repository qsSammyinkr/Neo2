import { createCommand } from "#base";
import { ChatInputCommandInteraction, EmbedBuilder, PermissionFlagsBits, GuildMember } from "discord.js";

createCommand({
    name: "mute",
    description: "Mute a member for 10 minutes.",
    defaultMemberPermissions: PermissionFlagsBits.ModerateMembers,
    options: [
        { name: "target", type: 6, description: "The member to mute", required: true },
    ],
    async run(interaction: ChatInputCommandInteraction) {
        const targetMember = interaction.options.getMember("target") as GuildMember;

        if (!targetMember) {
            await interaction.reply({ content: "Member not found.", ephemeral: true });
            return;
        }

        try {
            await targetMember.timeout(10 * 60 * 1000); // 10 minutos
            const embed = new EmbedBuilder()
                .setTitle("Member Muted")
                .setDescription(`${targetMember.user.tag} has been muted for 10 minutes.`)
                .setColor("Yellow")
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch {
            await interaction.reply({ content: "I can't mute this member.", ephemeral: true });
        }
    },
});
