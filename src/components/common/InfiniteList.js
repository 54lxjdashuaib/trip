import React, { useEffect, useRef } from "react";

export default function InfiniteList({ items = [], renderItem, onLoadMore }) {
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!onLoadMore) return undefined;
    const sentinel = sentinelRef.current;
    if (!sentinel) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          onLoadMore();
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [onLoadMore]);

  return (
    <div className="infinite-list">
      {items.map((item, index) => (
        <div key={item?.id ?? index} className="infinite-list__item">
          {renderItem(item)}
        </div>
      ))}
      <div ref={sentinelRef} className="infinite-list__sentinel" />
    </div>
  );
}
