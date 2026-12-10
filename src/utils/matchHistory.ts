import { IMatch } from '../types';

export type FormOutcome = 'W' | 'D' | 'L';

export interface TeamRecentMatch {
    match: IMatch;
    outcome: FormOutcome;
}

const CREST_COLORS = [
    '#008b3e',
    '#dc2626',
    '#2563eb',
    '#d97706',
    '#7c3aed',
    '#0d9488',
    '#be123c',
    '#1d4ed8',
];

export const getTeamBadge = (teamName: string) => {
    const clean = teamName.trim();
    const words = clean.split(/\s+/);
    const initials =
        words.length >= 2
            ? `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
            : clean.slice(0, 2).toUpperCase();

    let hash = 0;
    for (let i = 0; i < clean.length; i++) {
        hash = clean.charCodeAt(i) + ((hash << 5) - hash);
    }
    const bg = CREST_COLORS[Math.abs(hash) % CREST_COLORS.length];

    return { initials, bg };
};

export const getMatchOutcomeForTeam = (match: IMatch, teamName: string): FormOutcome => {
    const homeScore = match.homeScore ?? 0;
    const awayScore = match.awayScore ?? 0;

    if (homeScore === awayScore) return 'D';

    if (match.homeTeam === teamName) {
        return homeScore > awayScore ? 'W' : 'L';
    }
    return awayScore > homeScore ? 'W' : 'L';
};

// Lấy 5 trận đấu gần nhất
export const getTeamRecentMatches = (
    matches: IMatch[],
    teamName: string,
    limit = 5,
    leagueId?: string
): TeamRecentMatch[] => {
    return matches
        .filter(
            (m) =>
                m.status === 'finished' &&
                m.homeScore !== null &&
                m.awayScore !== null &&
                (!leagueId || m.leagueId === leagueId) &&
                (m.homeTeam === teamName || m.awayTeam === teamName)
        )
        .sort((a, b) => new Date(b.kickoff).getTime() - new Date(a.kickoff).getTime())
        .slice(0, limit)
        .map((match) => ({
            match,
            outcome: getMatchOutcomeForTeam(match, teamName),
        }));
};