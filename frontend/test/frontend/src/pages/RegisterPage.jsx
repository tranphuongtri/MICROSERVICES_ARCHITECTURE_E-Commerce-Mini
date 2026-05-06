import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../api/userApi";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      await register(form);
      setSuccess("Đăng ký thành công! Đang chuyển trang...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Đăng ký thất bại");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Đăng ký</h2>
        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}
        <input style={styles.input} placeholder="Họ tên"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input style={styles.input} placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input style={styles.input} placeholder="Mật khẩu" type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button style={styles.btn} onClick={handleSubmit}>Đăng ký</button>
        <p style={styles.link}>Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>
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
  success: { color:"green", marginBottom:12 },
  link: { textAlign:"center", marginTop:12 },
};