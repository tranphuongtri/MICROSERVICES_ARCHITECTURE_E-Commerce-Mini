import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <Link to="/products" style={styles.brand}>🛒 Shopee Mini</Link>
      <div style={styles.links}>
        {user ? (
          <>
            <span style={styles.text}>Xin chào, {user.name}</span>
            <Link to="/cart" style={styles.link}>Giỏ hàng</Link>
            <button onClick={handleLogout} style={styles.btn}>Đăng xuất</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Đăng nhập</Link>
            <Link to="/register" style={styles.link}>Đăng ký</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: { display:"flex", justifyContent:"space-between", alignItems:"center",
    padding:"12px 24px", background:"#ee4d2d", color:"#fff" },
  brand: { color:"#fff", fontWeight:"bold", fontSize:20, textDecoration:"none" },
  links: { display:"flex", gap:16, alignItems:"center" },
  link: { color:"#fff", textDecoration:"none" },
  text: { color:"#fff" },
  btn: { background:"transparent", border:"1px solid #fff",
    color:"#fff", padding:"4px 12px", cursor:"pointer", borderRadius:4 },
};