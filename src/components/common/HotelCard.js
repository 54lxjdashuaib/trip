import React from "react";

export default function HotelCard({ hotel, onClick }) {
  return (
    <div
      className="hotel-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (!onClick) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <div className="hotel-card__media">
        <img
          src={
            hotel?.image ||
            "https://images.unsplash.com/photo-1501117716987-c8e1ecb210b9?auto=format&fit=crop&w=800&q=80"
          }
          alt={hotel?.name || "hotel"}
        />
      </div>
      <div className="hotel-card__info">
        <div className="hotel-card__name">{hotel?.name}</div>
        <div className="hotel-card__meta">
          {hotel?.rating} 分 · {hotel?.address}
        </div>
        <div className="hotel-card__price">￥{hotel?.price} 起</div>
      </div>
    </div>
  );
}
