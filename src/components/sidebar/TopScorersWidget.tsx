import React, { useMemo } from 'react';
import { ITopScorer } from '../../types';
import useAPI from '../../hooks/useAPI';
import { BASE_URL } from '../../services/api';
import { LEAGUE_NAMES } from '../../utils/leagues';
import WidgetCard from './WidgetCard';

interface TopScorersWidgetProps {
    leagueId: string;
    limit?: number; // so cau thu hien thi, mac dinh 5
}

const cellStyle: React.CSSProperties = { padding: '6px 4px', textAlign: 'center' };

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
        if (loading) return <p style={{ color: '#666' }}>Đang tải...</p>;
        if (error) return <p style={{ color: 'red' }}>Không tải được danh sách vua phá lưới.</p>;
        if (scorers.length === 0) return <p style={{ color: '#666' }}>Chưa có dữ liệu.</p>;

        return (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <thead>
                <tr style={{ color: '#888', fontSize: '12px', borderBottom: '1px solid #eee' }}>
                    <th style={cellStyle}>#</th>
                    <th style={{ ...cellStyle, textAlign: 'left' }}>Cầu thủ</th>
                    <th style={cellStyle}>Bàn</th>
                </tr>
                </thead>
                <tbody>
                {scorers.map((row) => (
                    <tr key={row.id} style={{ borderBottom: '1px solid #f3f3f3' }}>
                        <td style={{ ...cellStyle, fontWeight: 'bold', color: '#00285e' }}>{row.position}</td>
                        <td style={{ ...cellStyle, textAlign: 'left' }}>
                            {row.player}
                            {/* ten doi nho ben duoi ten cau thu cho do chat */}
                            <div style={{ fontSize: '12px', color: '#888' }}>{row.team}</div>
                        </td>
                        <td style={{ ...cellStyle, fontWeight: 'bold' }}>{row.goals}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        );
    };

    return <WidgetCard title={title}>{renderBody()}</WidgetCard>;
};

export default TopScorersWidget;