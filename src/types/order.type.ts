import { Timestamp } from "firebase/firestore";

import type { CartItem } from "./cart.type";
import type { Address } from "./user.type";

export type paymentType = "COD";
export type status = "PENDING" | "CANCELLED" | "DELIVERED";

export type Order = {
  items: CartItem[];
  paymentType: paymentType;
  address: Address;
  status: status;
  createdAt: Timestamp;
  totalPrice: number;
  userId: string;
};

export type DisplayOrder = Order & {
  uid: string;
};
