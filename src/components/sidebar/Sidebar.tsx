import { useEffect, useState } from "react";
import { DEFAULT_LEAGUE_ID } from "../../utils/leagues";
import LeagueTabs from "./LeagueTabs";
import StandingsWidget from "../widgets/StandingsWidget";
import MatchScheduleWidget from "../widgets/MatchScheduleWidget";
import TopScorersWidget from "../widgets/TopScorersWidget";
//import FavoriteTeamsWidget from "../widgets/FavoriteTeamsWidget";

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
            <TopScorersWidget leagueId={active} />
            { /*   <FavoriteTeamsWidget key={active} leagueId={active} /> */}
        </aside>
    );
};

export default Sidebar;