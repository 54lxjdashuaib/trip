import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 用于登录后跳转

export default function LoginPage() {
  const navigate = useNavigate(); // 获取跳转方法
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("merchant");
  // 存储账号/密码输入值
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  // 存储提交状态（避免重复提交）
  const [loading, setLoading] = useState(false);

  // 登录请求
  const handleLogin = () => {
    if (!username || !password) {
      alert("账号和密码不能为空！");
      return;
    }
    setLoading(true);
    fetch("http://localhost:3000/api/user/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json", 
      },
      body: JSON.stringify({ username, password }), 
    })
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        if (data.code === 200) {
          alert("登录成功！");
          localStorage.setItem("userRole", data.data.role);
          if (data.data.role === "admin") {
            navigate("/admin/audit");
          } else {
            navigate("/admin/edit");
          }
        } else {
          alert(data.msg || "账号或密码错误！");
        }
      })
      .catch((err) => {
        setLoading(false);
        console.error("登录失败:", err);
        alert("登录失败，请检查后端服务是否启动！");
      });
  };

  // 注册请求
  const handleRegister = () => {
    if (!username || !password) {
      alert("账号和密码不能为空！");
      return;
    }
    setLoading(true);
    fetch("http://localhost:3000/api/user/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password, role }), 
    })
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);
        if (data.code === 200) {
          alert("注册成功！请登录");
          setMode("login"); 
        } else {
          alert(data.msg || "注册失败！");
        }
      })
      .catch((err) => {
        setLoading(false);
        console.error("注册失败:", err);
        alert("注册失败，请检查后端服务是否启动！");
      });
  };

  return (
    <div className="page admin-auth">
      <div className="auth-card">
        <div className="auth-card__tabs">
          <button
            type="button"
            className={`tab${mode === "login" ? " is-active" : ""}`}
            onClick={() => setMode("login")}
          >
            登录
          </button>
          <button
            type="button"
            className={`tab${mode === "register" ? " is-active" : ""}`}
            onClick={() => setMode("register")}
          >
            注册
          </button>
        </div>

        <div className="auth-card__body">
          <label className="field">
            <span className="field__label">账号</span>
            <input 
              className="field__control" 
              placeholder="请输入账号" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
          <label className="field">
            <span className="field__label">密码</span>
            <input
              className="field__control"
              type="password"
              placeholder="请输入密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {mode === "register" && (
            <label className="field">
              <span className="field__label">角色选择</span>
              <select
                className="field__control"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="merchant">商户</option>
                <option value="admin">管理员</option>
              </select>
            </label>
          )}

          <button 
            type="button" 
            className="primary-btn"
            onClick={mode === "login" ? handleLogin : handleRegister}
            disabled={loading} 
          >
            {loading ? "处理中..." : (mode === "login" ? "登录" : "注册")}
          </button>
        </div>
      </div>
    </div>
  );
}
