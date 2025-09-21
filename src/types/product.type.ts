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

export type Rating = 1 | 2 | 3 | 4 | 5;

export type Review = {
  title: string;
  description: string;
  rating: Rating;
  productId: string;
  userId: string;
  createdAt: Timestamp;
};

export type DisplayReview = {
  title: string;
  description: string;
  rating: Rating;
  productId: string;
  userId: string;
  uid: string;
  userName: string;
  createdAt: Timestamp;
};
