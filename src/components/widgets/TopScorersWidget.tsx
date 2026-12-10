import React, { useMemo } from 'react';
import { ITopScorer } from '../../types';
import useAPI from '../../hooks/useAPI';
import { BASE_URL } from '../../services/api';
import { LEAGUE_NAMES } from '../../utils/leagues';
import WidgetCard from './WidgetCard';
import '../../assets/styles/TopScorersWidget.css';

interface TopScorersWidgetProps {
    leagueId: string;
    limit?: number; // so cau thu hien thi, mac dinh 5
}

const TopScorersWidget: React.FC<TopScorersWidgetProps> = ({ leagueId, limit = 5 }) => {
    const { data, loading, error } = useAPI<ITopScorer[]>(`${BASE_URL}/topScorers?leagueId=${leagueId}`);

    // sap theo thu hang, ai nhieu ban nhat len dau
    const scorers = useMemo(() => {
        if (!data) return [];
        return [...data].sort((a, b) => a.position - b.position).slice(0, limit);
    }, [data, limit]);

    const leagueName = LEAGUE_NAMES[leagueId];
    const title = leagueName ? `Vua phá lưới - ${leagueName}` : 'Vua phá lưới';

    const renderBody = () => {
        if (loading) return <p className="scorers-widget__msg">Đang tải...</p>;
        if (error) return <p className="scorers-widget__msg scorers-widget__msg--error">Không tải được danh sách vua phá lưới.</p>;
        if (scorers.length === 0) return <p className="scorers-widget__msg">Chưa có dữ liệu.</p>;

        return (
            <table className="scorers-widget__table">
                <thead>
                <tr>
                    <th>#</th>
                    <th className="scorers-widget__player">Cầu thủ</th>
                    <th>Bàn</th>
                </tr>
                </thead>
                <tbody>
                {scorers.map((row) => (
                    <tr key={row.id}>
                        <td className="scorers-widget__pos">{row.position}</td>
                        <td className="scorers-widget__player">
                            {row.player}
                            {/* ten doi nho ben duoi ten cau thu cho do chat */}
                            <div className="scorers-widget__team">{row.team}</div>
                        </td>
                        <td className="scorers-widget__goals">{row.goals}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        );
    };

    return <WidgetCard title={title}>{renderBody()}</WidgetCard>;
};

export default TopScorersWidget;