import React from "react";

export default function Banner({ image, title, subtitle, onClick }) {
  return (
    <div
      className="banner"
      style={image ? { backgroundImage: `url(${image})` } : undefined}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(event) => {
        if (!onClick) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <div className="banner__overlay" />
      <div className="banner__content">
        {title && <h2 className="banner__title">{title}</h2>}
        {subtitle && <p className="banner__subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}
