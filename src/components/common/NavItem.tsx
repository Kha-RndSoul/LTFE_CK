import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ICategory } from '../../types';
import { LEAGUE_NAMES } from '../../utils/leagues';

interface NavItemProps {
    category: ICategory;
    subItems: ICategory[];
}

const NavItem: React.FC<NavItemProps> = ({ category, subItems }) => {
    const [isHover, setIsHover] = useState<boolean>(false);
    const hasSub = subItems.length > 0;

    // neu muc cha la 1 giai thi dong dau la chinh giai do
    const menuItems: { to: string; label: string }[] = [];
    if (LEAGUE_NAMES[category.id]) {
        menuItems.push({ to: `/the-thao/${category.id}`, label: LEAGUE_NAMES[category.id] });
    }
    subItems.forEach((sub) => {
        menuItems.push({ to: `/the-thao/${sub.id}`, label: sub.name });
    });

    return (
        <div
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
            style={{
                position: 'relative',
                padding: '12px 0',
                margin: '-12px 0',
                borderBottom: isHover ? '2px solid #008b3e' : '2px solid transparent',
            }}
        >
            <Link
                to={`/the-thao/${category.id}`}
                style={{
                    color: isHover ? '#008b3e' : '#333',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                }}
            >
                {category.name}
            </Link>

            {/* menu xo xuong */}
            {hasSub && isHover && (
                <div
                    style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        minWidth: '260px',
                        backgroundColor: '#f0f0f0',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
                        zIndex: 1000,
                        fontWeight: 'normal',
                        fontSize: '16px',
                    }}
                >
                    {menuItems.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setIsHover(false)} // bam xong thi dong menu
                            style={{
                                display: 'block',
                                padding: '12px 24px',
                                color: '#222',
                                textDecoration: 'none',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = '#008b3e')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = '#222')}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default NavItem;