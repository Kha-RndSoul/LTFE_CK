import React from 'react';
import { getTeamBadge } from '../../utils/matchHistory';
import '../../assets/styles/TeamLogo.css';

declare const require: {
    context(path: string, deep: boolean, filter: RegExp): {
        keys(): string[];
        (key: string): string;
    };
};

// nap tat ca anh trong thu muc logo
const files = require.context('../../assets/images/logo', false, /\.(png|jpe?g|svg|webp)$/);

const toSlug = (name: string) =>
    name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const TeamLogo: React.FC<{ team: string }> = ({ team }) => {
    const slug = toSlug(team);
    const key = files.keys().find((k) => k.replace('./', '').replace(/\.\w+$/, '') === slug);

    if (key) return <img className="team-logo" src={files(key)} alt="" />;

    // chua co anh thi hien huy hieu chu
    const badge = getTeamBadge(team);
    return (
        <span className="team-logo team-logo--text" style={{ backgroundColor: badge.bg }}>
            {badge.initials}
        </span>
    );
};

export default TeamLogo;