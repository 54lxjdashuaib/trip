import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function HotelEditPage() {
  const navigate = useNavigate();
  const params = useParams();
  const hotelId = params.id;

  // 表单数据状态
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "shanghai",
    star: "3",
    openTime: "",
    scenic: "",
    traffic: "",
    discount: "",
    score: 4.5,
    image: "" 
  });

  // 多房型数据
  const [rooms, setRooms] = useState([{ type: "", price: "" }]);
  const [loading, setLoading] = useState(false);

  // 编辑模式加载数据
  useEffect(() => {
    if (hotelId) {
      setLoading(true);
      fetch(`http://localhost:3000/api/hotel/detail/${hotelId}`)
        .then((res) => res.json())
        .then((data) => {
          setLoading(false);
          if (data.code === 200) {
            setFormData({
              name: data.data.name || "",
              address: data.data.address || "",
              city: data.data.city || "shanghai",
              star: data.data.star?.toString() || "3",
              openTime: data.data.openTime || "",
              scenic: data.data.scenic?.join(",") || "",
              traffic: "",
              discount: data.data.discount || "",
              score: data.data.score || 4.5,
              image: data.data.image || "" 
            });
            setRooms(data.data.rooms?.length ? data.data.rooms : [{ type: data.data.roomType?.[0] || "", price: data.data.price?.toString() || "" }]);
          }
        })
        .catch((err) => {
          setLoading(false);
          alert("加载酒店数据失败！");
        });
    }
  }, [hotelId]);

  // 图片上传处理
const handleImageUpload = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("请上传图片格式文件！");
    return;
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.src = event.target.result;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const maxWidth = 500;
      const scale = maxWidth / img.width;
      canvas.width = maxWidth;
      canvas.height = img.height * scale;

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const quality = 0.5;
      const compressedBase64 = canvas.toDataURL("image/jpeg", quality);

      const compressedSize = (compressedBase64.length * 3) / 4 / 1024;
      console.log(`压缩后图片大小：${compressedSize.toFixed(2)}KB`);

      setFormData((prev) => ({ ...prev, image: compressedBase64 }));
    };
  };
  reader.readAsDataURL(file);
};

// 图片上传输入框
<input 
  type="file"
  accept="image/*" 
  onChange={handleImageUpload}
  style={{marginTop: '8px'}}
/>

  const addRoom = () => setRooms(prev => [...prev, { type: "", price: "" }]);
  const removeRoom = (index) => {
    if (rooms.length > 1) setRooms(prev => prev.filter((_, i) => i !== index));
    else alert("至少保留一个房型！");
  };
  const updateRoom = (index, field, value) => {
    setRooms(prev => {
      const newRooms = [...prev];
      newRooms[index][field] = value;
      return newRooms;
    });
  };

  // 表单提交
  const handleSubmit = () => {
    // 校验必填项
    if (!formData.name || !formData.address || !formData.star || !formData.openTime) {
      alert("酒店名称、地址、星级、开业时间为必填项！");
      return;
    }
    // 校验房型
    for (let i = 0; i < rooms.length; i++) {
      if (!rooms[i].type || !rooms[i].price) {
        alert(`第${i+1}个房型的名称和价格为必填项！`);
        return;
      }
    }

    setLoading(true);
    const submitData = {
      ...formData,
      star: parseInt(formData.star),
      openTime: formData.openTime,
      roomType: rooms.map(r => r.type), 
      price: parseInt(rooms[0].price), 
      rooms: rooms, 
      scenic: formData.scenic.split(",").map(item => item.trim()),
      status: "pending"
    };

    const requestConfig = {
      method: hotelId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submitData),
    };

    const url = hotelId ? `http://localhost:3000/api/hotel/edit/${hotelId}` : `http://localhost:3000/api/hotel/add`;

    fetch(url, requestConfig)
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        if (data.code === 200) {
          alert(hotelId ? "编辑成功！" : "新增成功！已进入审核队列");
          const userRole = localStorage.getItem("userRole");
          navigate(userRole === "admin" ? "/admin/audit" : "/admin/edit");
        } else {
          alert(data.msg || "提交失败！");
        }
      })
      .catch((err) => {
        setLoading(false);
        alert("提交失败，请检查后端服务！");
      });
  };

  if (loading && hotelId) return <div className="page admin-edit">加载中...</div>;

  return (
    <div className="page admin-edit">
      <div className="card">
        <h2>{hotelId ? "编辑酒店信息" : "录入酒店信息"}</h2>
        
        {/* 基础信息 */}
        <div className="form-grid">
          <label className="field">
            <span className="field__label">酒店名称 <span style={{color: 'red'}}>*</span></span>
            <input 
              className="field__control" 
              placeholder="请输入酒店名称"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </label>
          <label className="field">
            <span className="field__label">酒店地址 <span style={{color: 'red'}}>*</span></span>
            <input 
              className="field__control" 
              placeholder="请输入酒店地址"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
            />
          </label>
          <label className="field">
            <span className="field__label">所属城市</span>
            <select 
              className="field__control"
              value={formData.city}
              onChange={(e) => setFormData({...formData, city: e.target.value})}
            >
              <option value="shanghai">上海</option>
              <option value="guangzhou">广州</option>
              <option value="beijing">北京</option>
              <option value="shenzhen">深圳</option>
            </select>
          </label>
          <label className="field">
            <span className="field__label">酒店星级 <span style={{color: 'red'}}>*</span></span>
            <select 
              className="field__control"
              value={formData.star}
              onChange={(e) => setFormData({...formData, star: e.target.value})}
            >
              <option value="1">1星</option>
              <option value="2">2星</option>
              <option value="3">3星</option>
              <option value="4">4星</option>
              <option value="5">5星</option>
            </select>
          </label>
        </div>

        {/* 开业时间 + 图片上传 */}
        <div className="form-grid" style={{marginTop: '16px'}}>
          <label className="field">
            <span className="field__label">开业时间 <span style={{color: 'red'}}>*</span></span>
            <input 
              className="field__control" 
              type="month"
              value={formData.openTime}
              onChange={(e) => setFormData({...formData, openTime: e.target.value})}
            />
          </label>
          <label className="field">
            <span className="field__label">酒店图片</span>
            <input 
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{marginTop: '8px'}}
            />
            {/* 图片预览 */}
            {formData.image && (
              <img 
                src={formData.image} 
                alt="预览" 
                style={{width: '100px', height: '80px', objectFit: 'cover', marginTop: '8px'}}
              />
            )}
          </label>
        </div>

        {/* 多房型 */}
        <div className="section" style={{marginTop: '16px'}}>
          <div className="section__title">
            房型与价格 <span style={{color: 'red'}}>*</span>
            <button type="button" className="outline-btn" onClick={addRoom} style={{marginLeft: '12px'}}>
              + 添加房型
            </button>
          </div>
          {rooms.map((room, index) => (
            <div key={index} style={{display: 'flex', gap: '12px', margin: '8px 0', alignItems: 'center'}}>
              <input 
                className="field__control" 
                placeholder="房型名称（如：标准双床房）"
                value={room.type}
                onChange={(e) => updateRoom(index, "type", e.target.value)}
                style={{flex: 2}}
              />
              <input 
                className="field__control" 
                type="number"
                placeholder="价格（如：399）"
                value={room.price}
                onChange={(e) => updateRoom(index, "price", e.target.value)}
                style={{flex: 1}}
              />
              {rooms.length > 1 && (
                <button 
                  type="button" 
                  className="outline-btn" 
                  onClick={() => removeRoom(index)}
                  style={{color: 'red'}}
                >
                  删除
                </button>
              )}
            </div>
          ))}
        </div>

        {/* 可选信息 */}
        <div className="section" style={{marginTop: '16px'}}>
          <div className="section__title">可选维度</div>
          <label className="field">
            <span className="field__label">附近景点</span>
            <input 
              className="field__control" 
              placeholder="如 外滩/迪士尼（多个用逗号分隔）"
              value={formData.scenic}
              onChange={(e) => setFormData({...formData, scenic: e.target.value})}
            />
          </label>
          <label className="field">
            <span className="field__label">交通/商场</span>
            <input 
              className="field__control" 
              placeholder="如 2 号线地铁站"
              value={formData.traffic}
              onChange={(e) => setFormData({...formData, traffic: e.target.value})}
            />
          </label>
        </div>

        <div className="section" style={{marginTop: '16px'}}>
          <div className="section__title">优惠信息</div>
          <input
            className="field__control"
            placeholder="如 节日优惠 8 折 / 套餐减 100"
            value={formData.discount}
            onChange={(e) => setFormData({...formData, discount: e.target.value})}
          />
        </div>

        <button 
          type="button" 
          className="primary-btn"
          onClick={handleSubmit}
          disabled={loading}
          style={{marginTop: '24px'}}
        >
          {loading ? "提交中..." : "保存"}
        </button>
      </div>
    </div>
  );
}