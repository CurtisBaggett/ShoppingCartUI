import ProductCard from "./ProductCard";
import { useProducts } from "../context/ProductContext";

const ProductList = () => {
  //Use this if using json server//
  //const { products, loading, error } = useProducts();

  //This section does not use json server//

  const { products } = useProducts();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {/*Uncomment if using json server 
            
      {loading && <p>Loading...</p>}
      {error && <div className="error">{error}</div>} */}

      {products.map((product) => (
        <ProductCard product={product} key={product.id} />
      ))}
    </div>
  );
};

export default ProductList;
