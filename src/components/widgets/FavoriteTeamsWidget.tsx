import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { IStanding } from '../../types';
import useAPI from '../../hooks/useAPI';
import { BASE_URL } from '../../services/api';
import { LEAGUE_NAMES } from '../../utils/leagues';
import TeamLogo from '../common/TeamLogo';
import '../../assets/styles/FavoriteTeamsWidget.css';

interface IVote {
    id: string;
    leagueId: string;
    team: string;
    count?: number;
}

const getVoted = (leagueId: string): string => {
    try {
        return localStorage.getItem(`favorite-team-voted:${leagueId}`) || '';
    } catch {
        return '';
    }
};

const FavoriteTeamsWidget: React.FC<{ leagueId: string }> = ({ leagueId }) => {
    const { data: teams } = useAPI<IStanding[]>(`${BASE_URL}/standings?leagueId=${leagueId}`);
    const { data: votes, refetch } = useAPI<IVote[]>(`${BASE_URL}/teamVotes?leagueId=${leagueId}`);

    const [votedTeam, setVotedTeam] = useState(() => getVoted(leagueId));
    const [choice, setChoice] = useState('');
    const [showAll, setShowAll] = useState(false);
    const [showResult, setShowResult] = useState(() => !!getVoted(leagueId));

    // đổi giải đấu thì đọc lại trạng thái đã bình chọn của giải đó
    useEffect(() => {
        const saved = getVoted(leagueId);
        setVotedTeam(saved);
        setChoice('');
        setShowResult(!!saved);
        setShowAll(false);
    }, [leagueId]);

    if (!teams) return null;

    const countOf = (team: string) =>
        (votes || []).filter((v) => v.team === team).reduce((sum, v) => sum + (v.count ?? 1), 0);
    const totalVotes = (votes || []).reduce((sum, v) => sum + (v.count ?? 1), 0);

    // lay 5 doi nhieu phieu nhat
    const top5 = [...teams].sort((a, b) => countOf(b.team) - countOf(a.team)).slice(0, 5);

    const handleVote = async () => {
        if (votedTeam || !choice) return;
        try {
            await axios.post(`${BASE_URL}/teamVotes`, { leagueId, team: choice });
            try {
                localStorage.setItem(`favorite-team-voted:${leagueId}`, choice);
            } catch {
            }
            setVotedTeam(choice);
            setShowResult(true);
            refetch();
        } catch (err) {
            console.error('Vote error:', err);
            alert('Gửi phiếu thất bại, thử lại nhé.');
        }
    };

    return (
        <>
            <div className="top-teams">
                <h3 className="top-teams__title">Top đội bóng</h3>
                {top5.map((t) => (
                    <div key={t.id} className="top-teams__row">
                        <TeamLogo team={t.team} />
                        <span>{t.team}</span>
                    </div>
                ))}
            </div>

            <div className="poll">
                <div className="poll__header">
                    <h3 className="poll__title">Thăm dò</h3>
                    <span className="poll__total">{totalVotes} biểu quyết</span>
                </div>

                <div className="poll__body">
                    <p className="poll__question">Bạn yêu thích đội nào nhất tại {LEAGUE_NAMES[leagueId]}?</p>
                    {votedTeam && <p className="poll__voted">Bạn đã bình chọn cho {votedTeam}.</p>}
                    {(showAll ? teams : teams.slice(0, 8)).map((t) => (
                        <label key={t.id} className="poll__option">
                            <input
                                type="radio"
                                name="favorite-team"
                                disabled={!!votedTeam}
                                checked={(votedTeam || choice) === t.team}
                                onChange={() => setChoice(t.team)}
                            />
                            <span className="poll__name">{t.team}</span>
                            {showResult && <span className="poll__count">{countOf(t.team)} phiếu</span>}
                        </label>
                    ))}
                    {teams.length > 8 && (
                        <button type="button" className="poll__more" onClick={() => setShowAll(!showAll)}>
                            {showAll ? 'Thu gọn' : 'Xem thêm'}
                        </button>
                    )}
                </div>

                <div className="poll__footer">
                    <button type="button" disabled={!choice || !!votedTeam} onClick={handleVote}>
                        {votedTeam ? 'Đã bình chọn' : 'Bình chọn'}
                    </button>
                    <button type="button" onClick={() => setShowResult(!showResult)}>
                        {showResult ? 'Ẩn kết quả' : 'Xem kết quả'}
                    </button>
                </div>
            </div>
        </>
    );
};

export default FavoriteTeamsWidget;