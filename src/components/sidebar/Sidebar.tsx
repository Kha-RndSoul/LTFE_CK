import { useEffect, useState } from "react";
import { DEFAULT_LEAGUE_ID } from "../../utils/leagues";
import LeagueTabs from "./LeagueTabs";
import StandingsWidget from "./StandingsWidget";
import MatchScheduleWidget from "./MatchScheduleWidget";

interface Props {
    leagueId?: string;
}

const Sidebar = ({ leagueId = DEFAULT_LEAGUE_ID }: Props) => {

    const [active, setActive] = useState(leagueId);

    // doi trang thi dat lai tab theo giai cua trang
    useEffect(() => {
        setActive(leagueId);
    }, [leagueId]);

    return (
        <aside>
            <LeagueTabs active={active} onChange={setActive} />
            <StandingsWidget leagueId={active} />
            <MatchScheduleWidget leagueId={active} />
            {/* neu da co TopScorersWidget thi giu lai o day, truyen leagueId={active} */}
        </aside>
    );
};

export default Sidebar;