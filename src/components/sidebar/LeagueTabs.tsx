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
        <select
            className="league-select"
            value={active}
            onChange={(e) => onChange(e.target.value)}
            aria-label="Chọn giải đấu"
        >
            {ids.map((id) => (
                <option key={id} value={id}>
                    {LEAGUE_NAMES[id]}
                </option>
            ))}
        </select>
    );
};

export default LeagueTabs;