import React from "react";

export default function FilterBar({ options = [], value, onChange, label }) {
  return (
    <div className="filter-bar">
      {label && <span className="filter-bar__label">{label}</span>}
      <div className="filter-bar__options">
        {options.map((option) => {
          const isActive = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              className={`filter-bar__btn${isActive ? " is-active" : ""}`}
              onClick={() => onChange?.(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
