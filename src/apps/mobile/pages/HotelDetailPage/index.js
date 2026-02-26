import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Calendar from "../../../../components/common/Calendar";
import { diffNights, formatDateShort } from "../../../../utils/date";

export default function HotelDetailPage() {
  const navigate = useNavigate();
  const params = useParams(); 
  const hotelId = params.id; 

  const [activeIndex, setActiveIndex] = useState(0);
  const [dates, setDates] = useState({ checkIn: "", checkOut: "" });
  const [hotel, setHotel] = useState(null); 
  const nights = diffNights(dates.checkIn, dates.checkOut);

  useEffect(() => {
    if (!hotelId) return; 
    fetch(`http://localhost:3000/api/hotel/detail/${hotelId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.code === 200) {
          setHotel(data.data); 
        }
      })
      .catch((err) => console.error("获取酒店详情失败:", err));
  }, [hotelId]);

  const hotelImages = useMemo(() => {
    if (!hotel) return [];
    const baseImages = [
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
    ];
    // 如果酒店有上传图片，插入到第一个位置
    if (hotel.image) {
      return [hotel.image, ...baseImages];
    }
    // 没有上传图片则用原有默认图
    return [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
      ...baseImages
    ];
  }, [hotel]);

  const sortedRooms = useMemo(() => {
    if (!hotel) {
      return [];
    }
    if (!hotel.rooms || hotel.rooms.length === 0) {
      return [{ id: 1, name: "暂无房型", price: hotel.price || 0, stock: 0 }];
    }
    return hotel.rooms.map((room, idx) => ({
      id: idx + 1,
      name: room.type || "未命名房型",
      price: parseInt(room.price) || 0,
      stock: 10,
    })).sort((a, b) => a.price - b.price);
  }, [hotel]);

  if (!hotel) {
    return <div className="page mobile-detail">加载中...</div>;
  }

  return (
    <div className="page mobile-detail">
      <div className="detail-nav">
        <button
          type="button"
          className="ghost-btn"
          onClick={() => navigate("/m/hotels")}
        >
          返回列表
        </button>
        <div className="detail-nav__title">{hotel.name}</div>
      </div>
      <div className="detail-banner">
        {/*  替换图片数组  */}
        <img src={hotelImages[activeIndex]} alt="hotel banner" />
        <button
          type="button"
          className="banner-arrow left"
          onClick={() =>
            setActiveIndex((prev) =>
              prev === 0 ? hotelImages.length - 1 : prev - 1
            )
          }
        >
          ‹
        </button>
        <button
          type="button"
          className="banner-arrow right"
          onClick={() =>
            setActiveIndex((prev) =>
              prev === hotelImages.length - 1 ? 0 : prev + 1
            )
          }
        >
          ›
        </button>
        <div className="detail-banner__controls">
          {/*  轮播新的图片数组 */}
          {hotelImages.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`dot${index === activeIndex ? " is-active" : ""}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      <section className="card detail-info">
        <h2>{hotel.name}</h2>
        <div className="detail-meta">{hotel.star}星级 · {hotel.score} 分 · 商务出行首选</div>
        <div className="detail-address">{hotel.address}</div>
      </section>

      <section className="card">
        <div className="section__title">选择日期</div>
        <div className="date-banner">
          {dates.checkIn && dates.checkOut
            ? `${formatDateShort(dates.checkIn)} - ${formatDateShort(
                dates.checkOut
              )} · ${nights} 晚`
            : "请选择入住/离店日期"}
        </div>
        <Calendar
          checkIn={dates.checkIn}
          checkOut={dates.checkOut}
          onChange={(nextDates) => setDates(nextDates)}
        />
      </section>

      <section className="card">
        <div className="section__title">房型与价格</div>
        <div className="room-list">
          {/*  渲染房型数据 */}
          {sortedRooms.map((room) => (
            <div key={room.id} className="room-card">
              <div>
                <div className="room-card__name">{room.name}</div>
                <div className="room-card__meta">剩余 {room.stock} 间</div>
              </div>
              <div className="room-card__price">￥{room.price}</div>
              <button type="button" className="outline-btn">
                预订
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}