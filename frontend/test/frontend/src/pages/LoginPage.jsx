import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/userApi";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { saveUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await login(form);
      saveUser(res.data.data);
      navigate("/products");
    } catch (err) {
      setError(err.response?.data?.message || "Đăng nhập thất bại");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Đăng nhập</h2>
        {error && <p style={styles.error}>{error}</p>}
        <input style={styles.input} placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input style={styles.input} placeholder="Mật khẩu" type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button style={styles.btn} onClick={handleSubmit}>Đăng nhập</button>
        <p style={styles.link}>Chưa có tài khoản? <Link to="/register">Đăng ký</Link></p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:"flex", justifyContent:"center",
    alignItems:"center", height:"100vh", background:"#f5f5f5" },
  card: { background:"#fff", padding:32, borderRadius:8,
    width:360, boxShadow:"0 2px 8px rgba(0,0,0,0.1)" },
  title: { textAlign:"center", color:"#ee4d2d", marginBottom:20 },
  input: { width:"100%", padding:10, marginBottom:12,
    border:"1px solid #ddd", borderRadius:4, boxSizing:"border-box" },
  btn: { width:"100%", padding:12, background:"#ee4d2d",
    color:"#fff", border:"none", borderRadius:4, cursor:"pointer", fontSize:16 },
  error: { color:"red", marginBottom:12 },
  link: { textAlign:"center", marginTop:12 },
};