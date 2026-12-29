import { productData } from '../utils/ProductData';
import ProductCard, { StockProductCard } from './ProductCard';

const ProductList = () => {
  const StockProduct = StockProductCard(ProductCard);

  return (
    <div className="flex flex-wrap">
      {productData.map((product) => (
        <div key={product.id}>
          {product.stock <= 10 ? (
            <StockProduct data={product} />
          ) : (
            <ProductCard data={product} />
          )}
        </div>
      ))}
    </div>
  );
};

export default ProductList;
