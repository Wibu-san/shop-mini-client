import type { Product } from "../data/products";
import ProductCard from "./ProductCard";

type Props = {
  title: string;
  items: Product[];
};

export default function ProductList({ title, items }: Props) {
  return (
    <section className="container">
      <h2 className="section-title">
        {title} ({items.length})
      </h2>
      {items.length === 0 ? (
        <p className="status">Không tìm thấy sản phẩm phù hợp.</p>
      ) : (
        <div className="product-grid">
          {items.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </section>
  );
}