import React, { useMemo } from 'react';
import { IMatch, IStanding } from '../../types';
import useAPI from '../../hooks/useAPI';
import { BASE_URL } from '../../services/api';
import { LEAGUE_NAMES } from '../../utils/leagues';
import { getTeamRecentMatches, TeamRecentMatch } from '../../utils/matchHistory';
import WidgetCard from './WidgetCard';
import '../../assets/styles/StandingsWidget.css';

interface StandingsWidgetProps {
    leagueId: string;
    limit?: number; // so doi hien thi la 8
}

const FORM_LABEL: Record<string, string> = { W: 'Thắng', D: 'Hòa', L: 'Thua' };

const StandingsWidget: React.FC<StandingsWidgetProps> = ({ leagueId, limit = 8 }) => {
    const { data, loading, error, refetch } = useAPI<IStanding[]>(`${BASE_URL}/standings?leagueId=${leagueId}`);
    const { data: allMatches } = useAPI<IMatch[]>(`${BASE_URL}/matches`);

    // sap theo thu hang
    const standings = useMemo(() => {
        if (!data) return [];
        return [...data].sort((a, b) => a.position - b.position).slice(0, limit);
    }, [data, limit]);

    const leagueName = LEAGUE_NAMES[leagueId];
    const title = leagueName ? `Bảng xếp hạng - ${leagueName}` : 'Bảng xếp hạng';

    // tinh phong do 5 tran gan nhat tu lich su dau trong db.json
    const renderForm = (recentMatches: TeamRecentMatch[]) => {
        if (recentMatches.length === 0) return null;
        return (
            <span className="standings-widget__form">
                {recentMatches.map(({ match, outcome }) => (
                    <span
                        key={match.id}
                        className={`standings-widget__dot standings-widget__dot--${outcome.toLowerCase()}`}
                        title={`${FORM_LABEL[outcome]} (${match.homeTeam} ${match.homeScore}-${match.awayScore} ${match.awayTeam})`}
                    />
                ))}
            </span>
        );
    };

    // hien thong bao neu dang tai / loi / rong
    const renderBody = () => {
        if (loading) return <p className="standings-widget__msg">Đang tải...</p>;
        if (error) {
            return (
                <div>
                    <p className="standings-widget__msg standings-widget__msg--error">
                        Không tải được bảng xếp hạng.
                    </p>
                    <button type="button" className="standings-widget__retry" onClick={refetch}>
                        Thử lại
                    </button>
                </div>
            );
        }
        if (standings.length === 0) return <p className="standings-widget__msg">Chưa có dữ liệu.</p>;

        return (
            <table className="standings-widget__table">
                <thead>
                <tr>
                    <th>#</th>
                    <th className="standings-widget__team">Đội</th>
                    <th>Tr</th>
                    <th>HS</th>
                    <th>Đ</th>
                    <th>Phong độ</th>
                </tr>
                </thead>
                <tbody>
                {standings.map((row) => {
                    const recentForm = getTeamRecentMatches(allMatches || [], row.team, 5, leagueId);
                    return (
                        <tr key={row.id}>
                            <td className="standings-widget__pos">{row.position}</td>
                            <td className="standings-widget__team">{row.team}</td>
                            <td>{row.played}</td>
                            {/* them dau + cho hieu so duong */}
                            <td>{row.goalDifference > 0 ? '+' + row.goalDifference : row.goalDifference}</td>
                            <td className="standings-widget__points">{row.points}</td>
                            <td>{renderForm(recentForm)}</td>
                        </tr>
                    );
                })}
                </tbody>
            </table>
        );
    };

    return <WidgetCard title={title}>{renderBody()}</WidgetCard>;
};

export default StandingsWidget;