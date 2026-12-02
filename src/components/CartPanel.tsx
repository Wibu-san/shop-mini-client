import type { CartItem } from "../utils/cart";
import { calcTotal, countItems } from "../utils/cart";
import { formatPrice } from "../utils/format";

type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClear: () => void;
  onClose: () => void;
};

export default function CartPanel({ items, onChangeQuantity, onRemove, onClear, onClose }: Props) {
  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <aside className="cart-panel">
        <div className="cart-head">
          <h2>🛒 Giỏ hàng ({countItems(items)})</h2>
          <div className="cart-head-actions">
            {items.length > 0 && (
              <button className="clear-btn" onClick={onClear}>
                Xóa hết
              </button>
            )}
            <button className="icon-btn" onClick={onClose} aria-label="Đóng giỏ hàng">
              ✕
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty-box">
            <p className="empty">Giỏ hàng đang trống.</p>
            <button className="btn continue-btn" onClick={onClose}>
              Tiếp tục mua sắm
            </button>
          </div>
        ) : (
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-item">
                <img src={product.image} alt={product.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <strong>{product.name}</strong>
                  <p>{formatPrice(product.price)}</p>
                  <div className="cart-item-actions">
                    <div className="qty">
                      <button onClick={() => onChangeQuantity(product.id, quantity - 1)}>−</button>
                      <span>{quantity}</span>
                      <button
                        onClick={() => onChangeQuantity(product.id, quantity + 1)}
                        disabled={quantity >= product.stock}
                      >
                        +
                      </button>
                    </div>
                    <button className="link-btn" onClick={() => onRemove(product.id)}>
                      Xóa
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-footer">
          <div className="cart-total">
            <span>Tổng cộng</span>
            <strong>{formatPrice(calcTotal(items))}</strong>
          </div>
        </div>
      </aside>
    </>
  );
}