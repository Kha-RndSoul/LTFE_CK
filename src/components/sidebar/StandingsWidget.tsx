import React, { useState, useEffect } from 'react';
import { IStanding } from '../../types';
import { getStandings } from '../../services/api';
import { LEAGUE_NAMES } from '../../utils/leagues';
import WidgetCard from './WidgetCard';
import '../../assets/styles/StandingsWidget.css';

interface StandingsWidgetProps {
    leagueId: string;
    limit?: number; // so doi hien thi la 8
}

const FORM_LABEL: Record<string, string> = { W: 'Thắng', D: 'Hòa', L: 'Thua' };

const StandingsWidget: React.FC<StandingsWidgetProps> = ({ leagueId, limit = 8 }) => {
    const [standings, setStandings] = useState<IStanding[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<boolean>(false);
    const [retryKey, setRetryKey] = useState<number>(0); 

    useEffect(() => {
        let isCancelled = false;

        const fetchStandings = async () => {
            setLoading(true);
            setError(false);
            try {
                const data = await getStandings(leagueId);
                if (!isCancelled) setStandings(data);
            } catch (err) {
                if (isCancelled) return;
                console.error('Loi tai bang xep hang:', err);
                setError(true);
            } finally {
                if (!isCancelled) setLoading(false);
            }
        };
        fetchStandings();

        return () => {
            isCancelled = true;
        };
    }, [leagueId, retryKey]);

    const leagueName = LEAGUE_NAMES[leagueId];
    const title = leagueName ? `Bảng xếp hạng - ${leagueName}` : 'Bảng xếp hạng';

    // doi nao chua co du lieu phong do thi de trong
    const renderForm = (form?: string) => {
        if (!form) return null;
        return (
            <span className="standings-widget__form">
                {form.split('').map((r, i) => (
                    <span
                        key={i}
                        className={`standings-widget__dot standings-widget__dot--${r.toLowerCase()}`}
                        title={FORM_LABEL[r]}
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
                    <button
                        type="button"
                        className="standings-widget__retry"
                        onClick={() => setRetryKey((k) => k + 1)}
                    >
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
                {standings.slice(0, limit).map((row) => (
                    <tr key={row.id}>
                        <td className="standings-widget__pos">{row.position}</td>
                        <td className="standings-widget__team">{row.team}</td>
                        <td>{row.played}</td>
                        {/* them dau + cho hieu so duong */}
                        <td>{row.goalDifference > 0 ? '+' + row.goalDifference : row.goalDifference}</td>
                        <td className="standings-widget__points">{row.points}</td>
                        <td>{renderForm(row.form)}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        );
    };

    return <WidgetCard title={title}>{renderBody()}</WidgetCard>;
};

export default StandingsWidget;