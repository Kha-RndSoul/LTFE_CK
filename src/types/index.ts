export interface ICategory {
    id: string;
    name: string;
    parentId?: string;
}

export interface INews {
    id: string;
    categoryId: string;
    title: string;
    summary: string;
    content: string;
    imageUrl: string;
    publishedAt: string;
}

export interface IStanding {
    id: string;
    leagueId: string;
    team: string;
    points: number;
    position: number;
    played: number; // so tran da dau
    goalDifference: number; // hieu so ban thang
    won?: number;
    drawn?: number;
    lost?: number;
    form?: string; // 5 tran gan nhat, W thang / D hoa / L thua
}

export type MatchStatus = 'scheduled' | 'live' | 'finished';

export interface IMatch {
    id: string;
    leagueId: string;
    homeTeam: string;
    awayTeam: string;
    homeScore: number | null;
    awayScore: number | null;
    kickoff: string; // gio da dang
    status: MatchStatus;
}

export interface ITopScorer {
    id: string;
    leagueId: string;
    player: string;
    team: string;
    goals: number;
    position: number;
}