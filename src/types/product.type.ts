import type { Timestamp } from "firebase/firestore";

export type Product = {
  uid: string;
  name: string;
  images: string[];
  categories: string[];
  description: string;
  price: number;
  createdAt: Timestamp;
};
