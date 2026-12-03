import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loadedId, setLoadedId] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let active = true;
    getProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .finally(() => {
        if (active) setLoadedId(id);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const loading = loadedId !== id;
  if (loading) return <p className="container status">Đang tải...</p>;

  const product = products.find((p) => p.id === Number(id));
  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/">← Về trang chủ</Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };

  return (
    <>
      <div className="container detail">
        <img src={product.image} alt={product.name} />
        <div className="detail-info">
          <Link
            to={`/category/${encodeURIComponent(product.category)}`}
            className="product-category"
          >
            Danh mục: {product.category}
          </Link>
          <h1>{product.name}</h1>
          <p className="product-price detail-price">{formatPrice(product.price)}</p>
          <p>{product.description}</p>
          <p>Còn lại: {product.stock} sản phẩm</p>
          {product.stock > 0 ? (
            <div className="detail-actions">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
              <button className="btn" onClick={handleBuy}>
                Mua ngay
              </button>
            </div>
          ) : (
            <span className="badge-out">Hết hàng</span>
          )}
        </div>
      </div>

      {related.length > 0 && <ProductList title="Sản phẩm tương tự" items={related} />}
    </>
  );
}