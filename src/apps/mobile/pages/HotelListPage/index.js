import React, { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FilterBar from "../../../../components/common/FilterBar";
import InfiniteList from "../../../../components/common/InfiniteList";
import useQueryParams from "../../../../hooks/useQueryParams";
import { diffNights, formatDateShort } from "../../../../utils/date";

const FILTER_OPTIONS = [
  { label: "综合排序", value: "default" },
  { label: "价格最低", value: "price" },
  { label: "评分最高", value: "rating" },
];

export default function HotelListPage() {
  const navigate = useNavigate();
  const params = useQueryParams();
  const city = params.get("city") || "shanghai";
  const keyword = params.get("keyword") || "";
  const checkIn = params.get("checkIn") || "";
  const checkOut = params.get("checkOut") || "";
  const nights = diffNights(checkIn, checkOut);

  const [sort, setSort] = useState("default");
  const [hotels, setHotels] = useState([]);

  // 从后端获取酒店列表
  useEffect(() => {
    fetch(`http://localhost:3000/api/hotel/list?city=${city}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.code === 200) {
          const adaptedHotels = data.data.map((item) => ({
            id: item.id,
            name: item.name,
            rating: item.score,
            address: item.address,
            price: item.price,
            image: item.image || "",
          }));
          setHotels(adaptedHotels);
        }
      })
      .catch((err) => console.error("获取酒店列表失败:", err));
  }, [city]);

  const sortedHotels = useMemo(() => {
    const next = [...hotels];
    if (sort === "price") {
      next.sort((a, b) => a.price - b.price);
    } else if (sort === "rating") {
      next.sort((a, b) => Number(b.rating) - Number(a.rating));
    }
    return next;
  }, [hotels, sort]);

  const handleLoadMore = () => {
    /* setHotels((prev) => [
      ...prev,
      ...prev.slice(0, 3).map((item, index) => ({
        ...item,
        id: prev.length + index + 1,
        name: `易宿精选酒店 ${prev.length + index + 1}`,
      })),
    ]); */
  }; 

  return (
    <div className="page mobile-list">
      <div className="list-header">
        <button
          type="button"
          className="ghost-btn"
          onClick={() => navigate("/m/search")}
        >
          返回查询
        </button>
        <div className="list-header__info">
          <div className="list-header__title">
            {city === "beijing"
              ? "北京"
              : city === "guangzhou"
              ? "广州"
              : city === "shenzhen"
              ? "深圳"
              : "上海"}
            · 酒店列表
          </div>
          <div className="list-header__meta">
            {checkIn && checkOut
              ? `${formatDateShort(checkIn)}-${formatDateShort(
                  checkOut
                )} · ${nights} 晚`
              : "请选择日期"}
            {keyword ? ` · ${keyword}` : ""}
          </div>
        </div>
      </div>
      <div className="card">
        <FilterBar
          label="排序"
          options={FILTER_OPTIONS}
          value={sort}
          onChange={setSort}
        />
      </div>
      {/* 渲染带图片的酒店列表 */}
      <InfiniteList
        items={sortedHotels}
        onLoadMore={handleLoadMore}
        hasMore={false}
        renderItem={(hotel) => (
          <div
            key={hotel.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #999',
              borderRadius: '12px',
              margin: '8px 12px',
              padding: '12px',
              cursor: 'pointer',
              gap: '16px'
            }}
            onClick={() => navigate(`/m/hotel/${hotel.id}`)}
          >
            {/* 酒店图片 */}
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '8px',
              overflow: 'hidden',
              flexShrink: 0
            }}>
              <img
                src={hotel.image || "https://picsum.photos/id/1040/300/200"}
                alt={hotel.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => {
                  e.target.src = "https://picsum.photos/id/1040/300/200";
                }}
              />
            </div>
            {/* 酒店信息 */}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '16px', fontWeight: '500', marginBottom: '4px' }}>
                {hotel.name}
              </div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: '8px' }}>
                {hotel.rating ? `${hotel.rating}分` : '暂无评分'} · {hotel.address?.substring(0, 15)}...
              </div>
              <div style={{ color: '#ff4d4f', fontSize: '14px', fontWeight: '500' }}>
                ¥{hotel.price} 起/晚
              </div>
            </div>
          </div>
        )}
      />
    </div>
  );
}