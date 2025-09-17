import { Timestamp } from "firebase/firestore";

export type Address = {
  fullName: string;
  phoneNumber: string;
  addressLine1: string;
  addressLine2?: string;
  state: string;
  town: string;
  pin: string;
};

export type User = {
  uid: string;
  email: string;
  username: string;
  fullName: string;
  addresses: Address[];
  admin: boolean;
  createdAt: Timestamp | null;
};
