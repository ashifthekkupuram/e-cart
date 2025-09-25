import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";

import type { Product } from "../types/product.type";
import { db } from "../firebase/config";

const useGetProduct = () => {
  const { productId } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const get_product = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!productId) {
          throw new Error("Product ID Required");
        }
        const response = await getDoc(doc(db, "products", productId));
        if (!response.exists()) {
          throw new Error("Product not found");
        }
        setProduct({ ...(response.data() as Product), uid: response.id });
        setError(null);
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
    get_product();
  }, [productId]);

  return { product, loading, error };
};

export default useGetProduct;
