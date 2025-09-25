import { Timestamp } from "firebase/firestore";

import type { CartItem } from "./cart.type";
import type { Address } from "./user.type";

export type paymentType = "COD";
export type status = "PENDING" | "CANCELLED" | "DELIVERED";

export type Order = {
  items: CartItem[];
  paymentType: paymentType;
  paid: boolean;
  paymentReference: string | null;
  address: Address;
  status: status;
  createdAt: Timestamp;
  totalPrice: number;
  userId: string;
};

export type DisplayOrder = Order & {
  uid: string;
};

export type AdminOrder = DisplayOrder & {
  userFullName: string;
  userUsername: string;
  userEmail: string;
};
