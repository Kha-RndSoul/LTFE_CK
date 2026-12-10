import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { IMatch } from '../../types';
import useAPI from '../../hooks/useAPI';
import { BASE_URL } from '../../services/api';
import '../../assets/styles/MatchTickerBar.css';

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

const getTeamBadge = (teamName: string) => {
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

const formatKickoff = (kickoff: string): string => {
    const date = new Date(kickoff);
    if (isNaN(date.getTime())) {
        return kickoff;
    }

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    const timeStr = date.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    });

    if (target.getTime() === today.getTime()) {
        return `Hôm nay, ${timeStr}`;
    }
    if (target.getTime() === tomorrow.getTime()) {
        return `Ngày mai, ${timeStr}`;
    }

    const weekday = date.toLocaleDateString('vi-VN', { weekday: 'long' });
    const capitalizedWeekday = weekday.charAt(0).toUpperCase() + weekday.slice(1);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');

    return `${capitalizedWeekday}, ${day}/${month}, ${timeStr}`;
};

const MatchTickerBar: React.FC = () => {
    const { data: matches, loading, error } = useAPI<IMatch[]>(`${BASE_URL}/matches`);
    const trackRef = useRef<HTMLDivElement | null>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const sortedMatches = useMemo(() => {
        if (!matches) return [];
        const priority: Record<IMatch['status'], number> = {
            live: 0,
            scheduled: 1,
            finished: 2,
        };
        return [...matches].sort((a, b) => {
            if (priority[a.status] !== priority[b.status]) {
                return priority[a.status] - priority[b.status];
            }
            return new Date(a.kickoff).getTime() - new Date(b.kickoff).getTime();
        });
    }, [matches]);

    const updateScrollState = () => {
        const el = trackRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 4);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };

    useEffect(() => {
        updateScrollState();
        window.addEventListener('resize', updateScrollState);
        return () => window.removeEventListener('resize', updateScrollState);
    }, [sortedMatches]);

    const handleScroll = (direction: 'left' | 'right') => {
        const el = trackRef.current;
        if (!el) return;
        const offset = direction === 'right' ? 555 : -555;
        el.scrollBy({ left: offset, behavior: 'smooth' });
    };

    if (loading || error || sortedMatches.length === 0) {
        return null;
    }

    return (
        <section className="match-ticker" aria-label="Lịch thi đấu nổi bật">
            {canScrollLeft && (
                <button
                    type="button"
                    className="match-ticker__arrow match-ticker__arrow--left"
                    onClick={() => handleScroll('left')}
                    aria-label="Xem trận trước"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>
            )}

            <div
                ref={trackRef}
                className="match-ticker__track"
                onScroll={updateScrollState}
            >
                {sortedMatches.map((match) => {
                    const homeBadge = getTeamBadge(match.homeTeam);
                    const awayBadge = getTeamBadge(match.awayTeam);
                    const showScore =
                        (match.status === 'live' || match.status === 'finished') &&
                        match.homeScore !== null &&
                        match.awayScore !== null;

                    return (
                        <Link
                            key={match.id}
                            to={`/the-thao/${encodeURIComponent(match.leagueId)}`}
                            className="match-ticker__item"
                        >
                            {match.status === 'live' ? (
                                <div className="match-ticker__time match-ticker__time--live">
                                    <span className="match-ticker__live-dot" />
                                    <span>Đang diễn ra</span>
                                </div>
                            ) : (
                                <div className="match-ticker__time">
                                    {match.status === 'finished'
                                        ? `KT • ${formatKickoff(match.kickoff)}`
                                        : formatKickoff(match.kickoff)}
                                </div>
                            )}

                            <div className="match-ticker__team">
                                <div className="match-ticker__team-info">
                                    <span
                                        className="match-ticker__crest"
                                        style={{ backgroundColor: homeBadge.bg }}
                                    >
                                        {homeBadge.initials}
                                    </span>
                                    <span className="match-ticker__team-name">
                                        {match.homeTeam}
                                    </span>
                                </div>
                                {showScore && (
                                    <span className="match-ticker__score">{match.homeScore}</span>
                                )}
                            </div>

                            <div className="match-ticker__team">
                                <div className="match-ticker__team-info">
                                    <span
                                        className="match-ticker__crest"
                                        style={{ backgroundColor: awayBadge.bg }}
                                    >
                                        {awayBadge.initials}
                                    </span>
                                    <span className="match-ticker__team-name">
                                        {match.awayTeam}
                                    </span>
                                </div>
                                {showScore && (
                                    <span className="match-ticker__score">{match.awayScore}</span>
                                )}
                            </div>
                        </Link>
                    );
                })}
            </div>

            {canScrollRight && (
                <button
                    type="button"
                    className="match-ticker__arrow match-ticker__arrow--right"
                    onClick={() => handleScroll('right')}
                    aria-label="Xem trận tiếp theo"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </button>
            )}
        </section>
    );
};

export default MatchTickerBar;