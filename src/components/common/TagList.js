import React from "react";

export default function TagList({ tags = [], activeTag, onChange }) {
  return (
    <div className="tag-list">
      {tags.map((tag) => {
        const isActive = tag === activeTag;
        return (
          <button
            key={tag}
            type="button"
            className={`tag-list__item${isActive ? " is-active" : ""}`}
            onClick={() => onChange?.(tag)}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
