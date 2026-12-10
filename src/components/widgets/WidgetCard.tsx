import React from 'react';
import '../../assets/styles/WidgetCard.css';

interface WidgetCardProps {
    title: string;
    children: React.ReactNode;
}

const WidgetCard: React.FC<WidgetCardProps> = ({ title, children }) => {
    return (
        <div className="widget-card">
            <h3 className="widget-card__title">{title}</h3>
            {children}
        </div>
    );
};

export default WidgetCard;