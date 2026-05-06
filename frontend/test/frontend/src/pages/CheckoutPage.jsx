import { useState } from "react";
import { createOrder, createPayment } from "../api/orderApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    setLoading(true);
    try {
      // Tạo order
      const orderRes = await createOrder({ userId: user.userId });
      const orderId = orderRes.data.data._id;

      // Thanh toán
      await createPayment({ orderId, userId: user.userId });

      setStatus("✅ Đặt hàng và thanh toán thành công!");
      setTimeout(() => navigate("/products"), 2000);
    } catch (err) {
      setStatus("❌ " + (err.response?.data?.message || "Thất bại"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Xác nhận đặt hàng</h2>
        <p style={styles.desc}>Nhấn nút bên dưới để hoàn tất đơn hàng.</p>
        {status && <p style={styles.status}>{status}</p>}
        <button style={styles.btn} onClick={handleCheckout} disabled={loading}>
          {loading ? "Đang xử lý..." : "Xác nhận & Thanh toán"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { display:"flex", justifyContent:"center",
    alignItems:"center", height:"80vh" },
  card: { background:"#fff", padding:32, borderRadius:8,
    width:400, boxShadow:"0 2px 8px rgba(0,0,0,0.1)", textAlign:"center" },
  title: { color:"#ee4d2d" },
  desc: { color:"#666", marginBottom:20 },
  status: { marginBottom:16, fontWeight:"bold" },
  btn: { width:"100%", padding:14, background:"#ee4d2d",
    color:"#fff", border:"none", borderRadius:4, cursor:"pointer", fontSize:16 },
};