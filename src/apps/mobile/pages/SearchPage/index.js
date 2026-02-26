import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Banner from "../../../../components/common/Banner";
import Calendar from "../../../../components/common/Calendar";
import FilterBar from "../../../../components/common/FilterBar";
import TagList from "../../../../components/common/TagList";

const CITY_OPTIONS = [
  { label: "上海", value: "shanghai" },
  { label: "北京", value: "beijing" },
  { label: "广州", value: "guangzhou" },
  { label: "深圳", value: "shenzhen" },
];

const STAR_OPTIONS = [
  { label: "不限", value: "" },
  { label: "三星", value: "3" },
  { label: "四星", value: "4" },
  { label: "五星", value: "5" },
];

const TAGS = ["亲子", "豪华", "免费停车", "早餐", "近地铁", "近商圈"];

export default function SearchPage() {
  const navigate = useNavigate();
  const [city, setCity] = useState("shanghai");
  const [keyword, setKeyword] = useState("");
  const [star, setStar] = useState("");
  const [tag, setTag] = useState("");
  const [dates, setDates] = useState({
    checkIn: "",
    checkOut: "",
  });

  const cityLabel = useMemo(
    () => CITY_OPTIONS.find((item) => item.value === city)?.label ?? "城市",
    [city]
  );

  return (
    <div className="page mobile-search">
      <Banner
        title="易宿酒店 · 冬季特惠"
        subtitle="精选高分酒店 · 订房最高立减"
        onClick={() => navigate("/m/hotel/1")}
      />

      <section className="card">
        <div className="row">
          <label className="field">
            <span className="field__label">选择城市</span>
            <select
              className="field__control"
              value={city}
              onChange={(event) => setCity(event.target.value)}
            >
              {CITY_OPTIONS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <div className="field">
            <span className="field__label">当前定位</span>
            <div className="field__control is-readonly">上海浦东新区</div>
          </div>
        </div>

        <label className="field">
          <span className="field__label">关键词</span>
          <input
            className="field__control"
            type="text"
            placeholder="酒店名 / 商圈 / 景点"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
        </label>

        <Calendar
          checkIn={dates.checkIn}
          checkOut={dates.checkOut}
          onChange={(nextDates) => setDates(nextDates)}
        />

        <FilterBar
          label="酒店星级"
          options={STAR_OPTIONS}
          value={star}
          onChange={setStar}
        />

        <div className="section">
          <div className="section__title">快捷标签</div>
          <TagList tags={TAGS} activeTag={tag} onChange={setTag} />
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={() => {
            const params = new URLSearchParams();
            params.set("city", city);
            if (keyword) params.set("keyword", keyword);
            if (dates.checkIn) params.set("checkIn", dates.checkIn);
            if (dates.checkOut) params.set("checkOut", dates.checkOut);
            if (star) params.set("star", star);
            if (tag) params.set("tag", tag);
            navigate(`/m/list?${params.toString()}`);
          }}
        >
          查询 {cityLabel} 酒店
        </button>
      </section>
    </div>
  );
}
