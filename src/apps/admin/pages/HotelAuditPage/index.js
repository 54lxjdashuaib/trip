import React, { useState, useEffect } from "react";
import StatusBadge from "../../../../components/admin/StatusBadge";

export default function HotelAuditPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  // 后端获取审核列表（包含完整酒店信息）
  useEffect(() => {
    fetch("http://localhost:3000/api/hotel/audit/list")
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        if (data.code === 200) {
          const adaptedItems = data.data.map((item) => ({
            id: item.id,
            name: item.name,
            owner: "商户" + (item.id % 3 + 1),
            status: item.status || "pending",
            address: item.address || "",
            star: item.star || "3",
            city: item.city || "shanghai",
            openTime: item.openTime || "",
            roomType: item.roomType || [],
            price: item.price || 0,
            rooms: item.rooms || [{ type: "", price: "" }], 
            scenic: item.scenic || [],
            discount: item.discount || ""
          }));
          setItems(adaptedItems);
        }
      })
      .catch((err) => {
        setLoading(false);
        console.error("获取审核列表失败:", err);
        alert("获取审核列表失败，请检查后端服务！");
      });
  }, []);

  // 展开/收起状态
  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  // 审核操作（通过/拒绝/下线）
  const updateStatus = (id, status) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    fetch(`http://localhost:3000/api/hotel/audit/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        status: status,
        reason: status === "rejected" ? "信息填写不完整" : ""
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.code === 200) {
          alert(`酒店${status === "approved" ? "审核通过" : status === "rejected" ? "审核拒绝" : "已下线"}！`);
          fetch("http://localhost:3000/api/hotel/audit/list")
            .then(res => res.json())
            .then(data => {
              if (data.code === 200) {
                const adaptedItems = data.data.map((item) => ({
                  id: item.id,
                  name: item.name,
                  owner: "商户" + (item.id % 3 + 1),
                  status: item.status,
                  address: item.address || "",
                  star: item.star || "3",
                  city: item.city || "shanghai",
                  openTime: item.openTime || "",
                  roomType: item.roomType || [],
                  price: item.price || 0,
                  rooms: item.rooms || [{ type: "", price: "" }],
                  scenic: item.scenic || [],
                  discount: item.discount || ""
                }));
                setItems(adaptedItems);
              }
            });
        } else {
          alert(data.msg || "操作失败！");
        }
      })
      .catch((err) => {
        console.error("更新状态失败:", err);
        alert("操作失败，请检查后端服务！");
      });
  };

  // 加载中状态
  if (loading) {
    return <div className="page admin-audit">加载中...</div>;
  }

  return (
    <div className="page admin-audit">
      <div className="card">
        <h2>酒店审核 / 发布 / 下线</h2>
        <div className="audit-list">
          {items.length === 0 ? (
            <div className="empty-tip">暂无待审核酒店</div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="audit-row" style={{border: '1px solid #eee', borderRadius: '8px', marginBottom: '16px', padding: '16px'}}>
                {/* 基础信息行 */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  width: '100%'
                }}>
                  {/* 左侧信息区 */}
                  <div style={{ minWidth: '220px', flexShrink: 0 }}>
                    <div className="audit-row__name">{item.name}</div>
                    <div className="audit-row__meta">提交人：{item.owner}</div>
                  </div>
                  
                  {/* 状态标签 */}
                  <div style={{ minWidth: '90px', textAlign: 'center', flexShrink: 0 }}>
                    <StatusBadge status={item.status} />
                  </div>
                  
                  {/* 右侧按钮组 */}
                  <div style={{
                    display: 'flex',
                    gap: '8px',
                    flexShrink: 0,
                    marginLeft: 'auto'
                  }}>
                    <button
                      type="button"
                      className="outline-btn"
                      onClick={() => toggleExpand(item.id)}
                    >
                      {expandedId === item.id ? "收起详情" : "展开详情"}
                    </button>
                    <button
                      type="button"
                      className="outline-btn"
                      onClick={() => updateStatus(item.id, "approved")}
                    >
                      通过
                    </button>
                    <button
                      type="button"
                      className="outline-btn"
                      onClick={() => updateStatus(item.id, "rejected")}
                    >
                      拒绝
                    </button>
                    <button
                      type="button"
                      className="outline-btn"
                      onClick={() => updateStatus(item.id, "offline")}
                    >
                      下线
                    </button>
                  </div>
                </div>

                {/* 展开的详细信息区域 */}
                {expandedId === item.id && (
                  <div style={{marginTop: '16px', paddingTop: '16px', borderTop: '1px dashed #ddd'}}>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px'}}>
                      <div>
                        <span style={{color: '#666'}}>所属城市：</span>
                        {item.city === 'shanghai' ? '上海' : item.city === 'guangzhou' ? '广州' : item.city === 'beijing' ? '北京' : '深圳'}
                      </div>
                      <div>
                        <span style={{color: '#666'}}>酒店地址：</span>
                        {item.address || '未填写'}
                      </div>
                      <div>
                        <span style={{color: '#666'}}>酒店星级：</span>
                        {item.star}星
                      </div>
                      <div>
                        <span style={{color: '#666'}}>开业时间：</span>
                        {item.openTime || '未填写'}
                      </div>
                    </div>

                    {/* 房型价格信息 */}
                    <div style={{marginTop: '12px'}}>
                      <span style={{color: '#666', fontWeight: '500'}}>房型与价格：</span>
                      <div style={{marginTop: '8px'}}>
                        {item.rooms.length > 0 ? (
                          item.rooms.map((room, idx) => (
                            <div key={idx} style={{marginBottom: '4px'}}>
                              • {room.type || '未填写'}：¥{room.price || 0}/晚
                            </div>
                          ))
                        ) : (
                          <div>未填写房型信息</div>
                        )}
                      </div>
                    </div>

                    {/* 其他可选信息 */}
                    <div style={{marginTop: '12px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px'}}>
                      <div>
                        <span style={{color: '#666'}}>附近景点：</span>
                        {item.scenic.length > 0 ? item.scenic.join('、') : '未填写'}
                      </div>
                      <div>
                        <span style={{color: '#666'}}>优惠信息：</span>
                        {item.discount || '未填写'}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}