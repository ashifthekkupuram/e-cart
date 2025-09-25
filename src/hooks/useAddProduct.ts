import { useState } from "react";

import supabase from "../supabase/config";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import toast from "react-hot-toast";

const useAddProduct = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const add_product = async (
    name: string,
    description: string,
    price: number,
    categories: string[],
    images: FileList,
    clearState: () => void
  ) => {
    setLoading(true);
    setError(null);
    try {
      const ext = "jpg";
      const uploadImages: string[] = [];

      await Promise.all(
        Array.from(images).map(async (image) => {
          const randomName =
            Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

          const fileName = `${randomName}.${ext}`;

          const { data, error } = await supabase.storage
            .from("images")
            .upload(fileName, image);

          if (error || !data) {
            throw error;
          }

          const { data: url } = supabase.storage
            .from("images")
            .getPublicUrl(fileName);

          uploadImages.push(url.publicUrl);
        })
      );

      await addDoc(collection(db, "products"), {
        name,
        description,
        price,
        categories,
        images: uploadImages,
        createdAt: Timestamp.now(),
      });

      clearState();
      setError(null);
      toast.success("Product Added");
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

  return { add_product, loading, error };
};

export default useAddProduct;
