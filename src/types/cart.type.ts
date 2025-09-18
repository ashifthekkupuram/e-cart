export type CartItem = {
  productId: string;
  image: string;
  productName: string;
  price: number;
  quantity: number;
  totalPrice: number;
};

export type Cart = {
  cart: CartItem[];
  totalPrice: number;
};
