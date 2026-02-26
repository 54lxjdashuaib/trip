import React from "react";

const STATUS_LABEL = {
  pending: "审核中",
  approved: "已通过",
  rejected: "未通过",
  offline: "已下线",
};

export default function StatusBadge({ status = "pending" }) {
  return (
    <span className={`status-badge status-badge--${status}`}>
      {STATUS_LABEL[status] || "未知"}
    </span>
  );
}
