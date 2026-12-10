import { LEAGUE_NAMES } from "../../utils/leagues";
import "../../assets/styles/LeagueTabs.css";

interface Props {
    active: string;
    onChange: (id: string) => void;
}

const LeagueTabs = ({ active, onChange }: Props) => {
    // lay danh sach giai
    const ids = Object.keys(LEAGUE_NAMES);

    return (
        <div className="league-tabs">
            {ids.map((id) => (
                <button
                    key={id}
                    type="button"
                    onClick={() => onChange(id)}
                    className={id === active ? "league-tabs__btn league-tabs__btn--active" : "league-tabs__btn"}
                >
                    {LEAGUE_NAMES[id]}
                </button>
            ))}
        </div>
    );
};

export default LeagueTabs;