import useRemoveFromCart from "../hooks/useRemoveFromCart";
import type { CartItem as CartItemType } from "../types/cart.type";

const CartItem = (Props: CartItemType) => {

  const { remove_to_cart, loading } = useRemoveFromCart()

  return (
    <tr className="hover:bg-slate-50">
      <td className="p-4 border-b border-slate-200 py-5">
        <img
          src={Props.image}
          alt={Props.productName}
          className="w-16 h-16 object-cover rounded"
        />
      </td>
      <td className="p-4 border-b border-slate-200 py-5">
        <p className="block font-semibold text-sm text-slate-800">{Props.productName}</p>
      </td>
      <td className="p-4 border-b border-slate-200 py-5">
        <p className="text-sm text-slate-500">{Props.quantity}</p>
      </td>
      <td className="p-4 border-b border-slate-200 py-5">
        <p className="text-sm text-slate-500">${Props.price}</p>
      </td>
      <td className="p-4 border-b border-slate-200 py-5">
        <p className="text-sm text-slate-500">${Props.totalPrice}</p>
      </td>
      <td className="p-4 border-b border-slate-200 py-5">
        <button onClick={() => remove_to_cart(Props.productId)} disabled={loading} type="button" className="text-slate-500 hover:text-slate-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </td>
    </tr>
  );
};

export default CartItem;
