// danh sach cac giai dau (co bang xep hang + lich thi dau)
export const LEAGUE_NAMES: Record<string, string> = {
    'anh': 'Ngoại hạng Anh',
    'tay-ban-nha': 'La Liga',
    'y': 'Serie A',
    'phap': 'Ligue 1',
    'duc': 'Bundesliga',
    'c1': 'Champions League',
    'europa-league': 'Europa League',
    'conference-league': 'Conference League',
    'v-league': 'V-League',
};

// giai hien o sidebar khi trang khong thuoc giai nao
export const DEFAULT_LEAGUE_ID = 'anh';

// kiem tra 1 category co phai giai dau khong
export const isLeague = (id?: string): boolean => {
    if (!id) return false;
    return Object.keys(LEAGUE_NAMES).includes(id);
};

const MAIN_LEAGUE_OF: Record<string, string> = {
    'chau-au': 'c1',
    'viet-nam': 'v-league',
};

// la giai thi hien chinh no, khong thi hien giai cua muc cha (vd: FA Cup => Ngoai hang Anh)
export const getSidebarLeagueId = (categoryId?: string, parentId?: string): string | undefined => {
    for (const id of [categoryId, parentId]) {
        if (!id) continue;
        if (isLeague(id)) return id;
        if (MAIN_LEAGUE_OF[id]) return MAIN_LEAGUE_OF[id];
    }
    return undefined;
};