import { createContext, useState, useEffect, useContext } from "react";
import data from "../data/db.json";

const ProductContext = createContext();

//Use this if using json server//

// export function ProductProvider({ children }) {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await fetch("/api/products");
//         if (!res.ok) {
//           throw new Error("Failed to fetch products");
//         }
//         const data = await res.json();
//         setProducts(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   return (
//     <ProductContext.Provider value={{ products, loading, error }}>
//       {children}
//     </ProductContext.Provider>
//   );
// }

//This section does not use json server//

export function ProductProvider({ children }) {
  const [products] = useState(data.products);

  return (
    <ProductContext.Provider value={{ products }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductContext);
}
