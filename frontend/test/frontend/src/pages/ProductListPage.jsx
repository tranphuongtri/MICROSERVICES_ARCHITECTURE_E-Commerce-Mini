import { useEffect, useState } from "react";
import { getProducts } from "../api/productApi";
import { addToCart } from "../api/cartApi";
import { useAuth } from "../context/AuthContext";

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [msg, setMsg] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    getProducts().then((res) => setProducts(res.data.data || []));
  }, []);

  const handleAddToCart = async (product) => {
    try {
      await addToCart({ userId: user.userId, productId: product._id, quantity: 1 });
      setMsg(`✅ Đã thêm "${product.name}" vào giỏ!`);
      setTimeout(() => setMsg(""), 2000);
    } catch {
      setMsg("❌ Thêm vào giỏ thất bại");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Danh sách sản phẩm</h2>
      {msg && <p style={styles.msg}>{msg}</p>}
      <div style={styles.grid}>
        {products.map((p) => (
          <div key={p._id} style={styles.card}>
            <div style={styles.image}>🛍️</div>
            <h3 style={styles.name}>{p.name}</h3>
            <p style={styles.price}>{p.price?.toLocaleString()}đ</p>
            <p style={styles.stock}>Còn: {p.stock} cái</p>
            <button style={styles.btn} onClick={() => handleAddToCart(p)}>
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding:24 },
  title: { color:"#ee4d2d", marginBottom:16 },
  msg: { background:"#fff3cd", padding:10, borderRadius:4, marginBottom:16 },
  grid: { display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))", gap:16 },
  card: { background:"#fff", borderRadius:8, padding:16,
    boxShadow:"0 2px 8px rgba(0,0,0,0.1)", textAlign:"center" },
  image: { fontSize:48, marginBottom:8 },
  name: { fontWeight:"bold", marginBottom:4 },
  price: { color:"#ee4d2d", fontSize:18, marginBottom:4 },
  stock: { color:"#888", marginBottom:12 },
  btn: { width:"100%", padding:10, background:"#ee4d2d",
    color:"#fff", border:"none", borderRadius:4, cursor:"pointer" },
};