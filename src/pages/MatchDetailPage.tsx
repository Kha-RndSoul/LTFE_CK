import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { IMatch } from '../types';
import useAPI from '../hooks/useAPI';
import { BASE_URL } from '../services/api';
import { LEAGUE_NAMES } from '../utils/leagues';
import { formatMatchTime } from '../utils/helpers';
import { getTeamBadge, getTeamRecentMatches, TeamRecentMatch } from '../utils/matchHistory';
import RequestState from '../components/common/RequestState';
import '../assets/styles/MatchDetailPage.css';

const formatBannerDateTime = (iso: string): string => {
    const date = new Date(iso);
    const weekday = date.toLocaleDateString('vi-VN', {
        weekday: 'long',
        timeZone: 'Asia/Ho_Chi_Minh',
    });
    const capitalizedWeekday = weekday.charAt(0).toUpperCase() + weekday.slice(1);
    const datePart = date.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'Asia/Ho_Chi_Minh',
    });
    const timePart = formatMatchTime(iso);
    return `${capitalizedWeekday} ${datePart}, ${timePart}`;
};

const MatchDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();

    const {
        data: match,
        loading,
        error,
        status,
        refetch,
    } = useAPI<IMatch>(id ? `${BASE_URL}/matches/${encodeURIComponent(id)}` : null);

    const { data: allMatches } = useAPI<IMatch[]>(`${BASE_URL}/matches`);

    const homeRecent = useMemo(() => {
        if (!match || !allMatches) return [];
        return getTeamRecentMatches(allMatches, match.homeTeam, 5, match.leagueId);
    }, [match, allMatches]);

    const awayRecent = useMemo(() => {
        if (!match || !allMatches) return [];
        return getTeamRecentMatches(allMatches, match.awayTeam, 5, match.leagueId);
    }, [match, allMatches]);

    if (loading) return <RequestState kind="loading" />;
    if (status === 404) return <RequestState kind="not-found" />;
    if (error) return <RequestState kind="error" onRetry={refetch} />;
    if (!match) return <RequestState kind="not-found" />;

    const leagueName = LEAGUE_NAMES[match.leagueId] || match.leagueId;
    const homeBadge = getTeamBadge(match.homeTeam);
    const awayBadge = getTeamBadge(match.awayTeam);
    const formattedClock = formatMatchTime(match.kickoff).replace(':', ' : ');

    const renderTeamHistoryColumn = (teamName: string, history: TeamRecentMatch[]) => (
        <div className="match-detail__form-col">
            <div className="match-detail__col-header">
                <span>{teamName}</span>
                <span className="match-detail__dots">
                    {history.map(({ match: item, outcome }) => (
                        <span
                            key={item.id}
                            className={`match-detail__dot match-detail__dot--${outcome.toLowerCase()}`}
                        />
                    ))}
                </span>
            </div>

            {history.length === 0 ? (
                <p className="match-detail__empty">Chưa có dữ liệu 5 trận gần nhất.</p>
            ) : (
                history.map(({ match: item }) => {
                    const hBadge = getTeamBadge(item.homeTeam);
                    const aBadge = getTeamBadge(item.awayTeam);
                    return (
                        <Link
                            key={item.id}
                            to={`/tran-dau/${encodeURIComponent(item.id)}`}
                            className="match-detail__history-row"
                        >
                            <div
                                className={`match-detail__history-team match-detail__history-team--left ${
                                    item.homeTeam === teamName ? 'match-detail__history-team--focus' : ''
                                }`}
                            >
                                <span
                                    className="match-detail__mini-crest"
                                    style={{ backgroundColor: hBadge.bg }}
                                >
                                    {hBadge.initials}
                                </span>
                                <span className="match-detail__history-name">{item.homeTeam}</span>
                            </div>

                            <span className="match-detail__score-pill">
                                {item.homeScore} - {item.awayScore}
                            </span>

                            <div
                                className={`match-detail__history-team match-detail__history-team--right ${
                                    item.awayTeam === teamName ? 'match-detail__history-team--focus' : ''
                                }`}
                            >
                                <span className="match-detail__history-name">{item.awayTeam}</span>
                                <span
                                    className="match-detail__mini-crest"
                                    style={{ backgroundColor: aBadge.bg }}
                                >
                                    {aBadge.initials}
                                </span>
                            </div>
                        </Link>
                    );
                })
            )}
        </div>
    );

    return (
        <section className="match-detail" aria-label="Chi tiết trận đấu">
            <div className="match-detail__league-bar">
                <Link
                    to={`/the-thao/${encodeURIComponent(match.leagueId)}`}
                    className="match-detail__league-link"
                >
                    <span className="match-detail__league-badge">GIẢI ĐẤU</span>
                    <span>{leagueName}</span>
                </Link>
                <Link to="/" className="match-detail__back">
                    ‹ Về trang chủ
                </Link>
            </div>

            <div className="match-detail__hero">
                <div className="match-detail__datetime-bar">
                    {formatBannerDateTime(match.kickoff)}
                </div>

                <div className="match-detail__scoreboard">
                    <div className="match-detail__team match-detail__team--home">
                        <span className="match-detail__team-name">{match.homeTeam}</span>
                        <span
                            className="match-detail__team-crest"
                            style={{ backgroundColor: homeBadge.bg }}
                        >
                            {homeBadge.initials}
                        </span>
                    </div>

                    <div className="match-detail__center">
                        <div className="match-detail__clock-box">
                            {match.status === 'scheduled'
                                ? formattedClock
                                : `${match.homeScore ?? 0} : ${match.awayScore ?? 0}`}
                        </div>
                        <span
                            className={`match-detail__status-tag ${
                                match.status === 'live' ? 'match-detail__status-tag--live' : ''
                            }`}
                        >
                            {match.status === 'live'
                                ? '● Đang diễn ra'
                                : match.status === 'finished'
                                    ? 'Kết thúc'
                                    : 'Sắp diễn ra'}
                        </span>
                    </div>

                    <div className="match-detail__team match-detail__team--away">
                        <span
                            className="match-detail__team-crest"
                            style={{ backgroundColor: awayBadge.bg }}
                        >
                            {awayBadge.initials}
                        </span>
                        <span className="match-detail__team-name">{match.awayTeam}</span>
                    </div>
                </div>
            </div>

            <div className="match-detail__form-section">
                <h2 className="match-detail__section-title">Phong độ gần đây</h2>
                <div className="match-detail__form-grid">
                    {renderTeamHistoryColumn(match.homeTeam, homeRecent)}
                    {renderTeamHistoryColumn(match.awayTeam, awayRecent)}
                </div>
            </div>
        </section>
    );
};

export default MatchDetailPage;