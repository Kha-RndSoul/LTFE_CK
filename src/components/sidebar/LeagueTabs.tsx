import { LEAGUE_NAMES } from "../../utils/leagues";

interface Props {
    active: string;
    onChange: (id: string) => void;
}

const LeagueTabs = ({ active, onChange }: Props) => {
    // lay danh sach giai
    const ids = Object.keys(LEAGUE_NAMES);

    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
            {ids.map((id) => (
                <button
                    key={id}
                    onClick={() => onChange(id)}
                    style={{
                        padding: "4px 8px",
                        fontSize: 12,
                        cursor: "pointer",
                        border: "1px solid #ccc",
                        borderRadius: 4,
                        background: id === active ? "#0a7d32" : "#fff",
                        color: id === active ? "#fff" : "#333",
                    }}
                >
                    {LEAGUE_NAMES[id]}
                </button>
            ))}
        </div>
    );
};

export default LeagueTabs;