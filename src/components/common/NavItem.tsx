import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ICategory } from '../../types';
import { LEAGUE_NAMES } from '../../utils/leagues';

interface NavItemProps {
    category: ICategory;
    subItems: ICategory[];
}

const NavItem: React.FC<NavItemProps> = ({ category, subItems }) => {
    const [isHover, setIsHover] = useState<boolean>(false);
    const [hoveredSubTo, setHoveredSubTo] = useState<string | null>(null);
    const location = useLocation();
    const currentPath = decodeURIComponent(location.pathname);

    const hasSub = subItems.length > 0;

    // Đánh dấu active
    const isActive =
        currentPath === `/the-thao/${category.id}` ||
        subItems.some((sub) => currentPath === `/the-thao/${sub.id}`);

    const isHighlighted = isHover || isActive;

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
            onMouseLeave={() => {
                setIsHover(false);
                setHoveredSubTo(null);
            }}
            style={{
                position: 'relative',
                padding: '12px 0',
                margin: '-12px 0',
            }}
        >
            <Link
                to={`/the-thao/${category.id}`}
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    color: isHighlighted ? '#008b3e' : '#333',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                }}
            >
                <span>{category.name}</span>
            </Link>

            {/* Dropdown menu */}
            {hasSub && isHover && (
                <div
                    style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        minWidth: '250px',
                        backgroundColor: '#ffffff',
                        border: '1px solid #e5e7eb',
                        borderTop: '2px solid #008b3e',
                        borderRadius: '0 0 6px 6px',
                        boxShadow: '0 6px 16px rgba(0, 0, 0, 0.12)',
                        zIndex: 1000,
                        fontWeight: 'normal',
                        fontSize: '15px',
                        overflow: 'hidden',
                    }}
                >
                    {menuItems.map((item) => {
                        const isItemActive = currentPath === item.to;
                        const isItemHovered = hoveredSubTo === item.to;

                        return (
                            <Link
                                key={item.to}
                                to={item.to}
                                onClick={() => setIsHover(false)}
                                onMouseEnter={() => setHoveredSubTo(item.to)}
                                onMouseLeave={() => setHoveredSubTo(null)}
                                style={{
                                    display: 'block',
                                    padding: '11px 20px',
                                    color: isItemActive || isItemHovered ? '#008b3e' : '#222',
                                    backgroundColor: isItemActive
                                        ? '#eaf7f0'
                                        : isItemHovered
                                            ? '#f8faf9'
                                            : 'transparent',
                                    fontWeight: isItemActive ? 600 : 400,
                                    textDecoration: 'none',
                                    transition: 'background-color 0.15s, color 0.15s',
                                }}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default NavItem;