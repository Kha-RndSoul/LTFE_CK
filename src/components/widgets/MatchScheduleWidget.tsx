import React from 'react';
import { IMatch } from '../../types';
import useAPI from '../../hooks/useAPI';
import { BASE_URL } from '../../services/api';
import { LEAGUE_NAMES } from '../../utils/leagues';
import { formatMatchDate, formatMatchTime } from '../../utils/helpers';
import WidgetCard from './WidgetCard';
import '../../assets/styles/MatchScheduleWidget.css';

interface MatchScheduleWidgetProps {
    leagueId: string; // giai can hien lich dau
    limit?: number; // tong so tran hien thi, mac dinh 5
}

const pickMatches = (matches: IMatch[], limit: number): IMatch[] => {
    const finished = matches.filter((m) => m.status === 'finished').slice(-2);
    const upcoming = matches
        .filter((m) => m.status !== 'finished')
        .slice(0, Math.max(limit - finished.length, 0));
    return [...finished, ...upcoming];
};

const MatchScheduleWidget: React.FC<MatchScheduleWidgetProps> = ({ leagueId, limit = 5 }) => {
    const { data, loading, error } = useAPI<IMatch[]>(`${BASE_URL}/matches?leagueId=${leagueId}`);

    const leagueName = LEAGUE_NAMES[leagueId];
    const title = leagueName ? `Lịch thi đấu - ${leagueName}` : 'Lịch thi đấu';
    // sap theo gio da roi moi chon tran
    const sorted = [...(data || [])].sort((a, b) => new Date(a.kickoff).getTime() - new Date(b.kickoff).getTime());
    const shownMatches = pickMatches(sorted, limit);

    const renderBody = () => {
        if (loading) return <p className="match-widget__msg">Đang tải...</p>;
        if (error) return <p className="match-widget__msg match-widget__msg--error">Không tải được lịch thi đấu.</p>;
        if (shownMatches.length === 0) return <p className="match-widget__msg">Chưa có dữ liệu.</p>;

        return (
            <div>
                {shownMatches.map((m) => (
                    <div key={m.id} className="match-widget__item">
                        {/* dong tren: ngay gio hoac dang truc tiep */}
                        <div className="match-widget__time">
                            {m.status === 'live' ? (
                                <span className="match-widget__live">● TRỰC TIẾP</span>
                            ) : (
                                `${formatMatchDate(m.kickoff)} · ${formatMatchTime(m.kickoff)}`
                            )}
                        </div>

                        {/* dong duoi: doi nha - ti so (hoac vs) - doi khach */}
                        <div className="match-widget__row">
                            <span className="match-widget__home">{m.homeTeam}</span>
                            <span className="match-widget__score">
                                {m.status === 'scheduled' ? 'vs' : `${m.homeScore ?? 0} - ${m.awayScore ?? 0}`}
                            </span>
                            <span className="match-widget__away">{m.awayTeam}</span>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    return <WidgetCard title={title}>{renderBody()}</WidgetCard>;
};

export default MatchScheduleWidget;