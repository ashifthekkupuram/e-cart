import { useState } from "react";
import { getDocs, collection } from "firebase/firestore";

import type { Product } from "../types/product.type";
import { db } from "../firebase/config";

const useGetProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const get_products = async () => {
    setLoading(true);
    setError(null);
    setProducts([]);
    try {
      const response = await getDocs(collection(db, "products"));
      if (response.empty) {
        throw new Error("Cannot get products");
      }
      response.forEach((product) => {
        setProducts((prev) => [...prev, product.data() as Product]);
      });
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return { get_products, products, loading, error };
};

export default useGetProducts;
