import { useEffect, useState } from "react";
import { getCart, removeFromCart } from "../api/cartApi";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const res = await getCart(user.userId);
      setCartItems(res.data.data || []);
    } catch {
      setCartItems([]);
    }
  };

  useEffect(() => { fetchCart(); }, []);

  const handleRemove = async (productId) => {
    await removeFromCart({ userId: user.userId, productId });
    fetchCart();
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Giỏ hàng</h2>
      {cartItems.length === 0 ? (
        <p>Giỏ hàng trống!</p>
      ) : (
        <>
          {cartItems.map((item, i) => (
            <div key={i} style={styles.item}>
              <span>📦 {item.productId}</span>
              <span>SL: {item.quantity}</span>
              <button style={styles.removeBtn}
                onClick={() => handleRemove(item.productId)}>Xóa</button>
            </div>
          ))}
          <button style={styles.checkoutBtn}
            onClick={() => navigate("/checkout")}>
            Tiến hành đặt hàng
          </button>
        </>
      )}
    </div>
  );
}

const styles = {
  container: { padding:24, maxWidth:600, margin:"0 auto" },
  title: { color:"#ee4d2d" },
  item: { display:"flex", justifyContent:"space-between",
    alignItems:"center", padding:12, background:"#fff",
    borderRadius:8, marginBottom:8, boxShadow:"0 1px 4px rgba(0,0,0,0.1)" },
  removeBtn: { background:"#ff4444", color:"#fff",
    border:"none", padding:"4px 12px", borderRadius:4, cursor:"pointer" },
  checkoutBtn: { width:"100%", padding:14, background:"#ee4d2d",
    color:"#fff", border:"none", borderRadius:4, cursor:"pointer",
    fontSize:16, marginTop:16 },
};