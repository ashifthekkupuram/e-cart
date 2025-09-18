import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import CartItem from "../components/CartItem";
import type { CartItem as CartItemType } from "../types/cart.type";

const HEADINGS = [
  "Product",
  "Name",
  "Quantity",
  "Price per Item",
  "Total Price",
];

const Cart = () => {
  const cart = useSelector((state: RootState) => state.cart);

  return (
    <div className="max-w-[720px] mx-auto">
      <div className="w-full flex justify-between items-center mb-3 mt-12 pl-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">
            Shopping Cart
          </h3>
          <p className="text-slate-500">Review your selected items.</p>
        </div>
        <div className="mx-3">
          <div className="w-full max-w-sm min-w-[200px] relative">
            <div className="relative">
              <input
                className="bg-white w-full pr-11 h-10 pl-3 py-2 bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-400 shadow-sm focus:shadow-md"
                placeholder="Search for product..."
              />
              <button
                className="absolute h-8 w-8 right-1 top-1 my-auto px-2 flex items-center bg-white rounded "
                type="button"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="3"
                  stroke="currentColor"
                  className="w-8 h-8 text-slate-600"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col w-full h-full overflow-scroll text-gray-700 bg-white shadow-md rounded-lg bg-clip-border">
        <table className="w-full text-left table-auto min-w-max">
          <thead>
            <tr className="border-b border-slate-300 bg-slate-50">
              {HEADINGS.map((head) => (
                <th
                  key={head}
                  className="p-4 text-sm font-normal leading-none text-slate-500"
                >
                  {head}
                </th>
              ))}
              <th className="p-4 text-sm font-normal leading-none text-slate-500"></th>
            </tr>
          </thead>
          <tbody>
            {cart.cart.length > 0 || false ? (
              cart.cart.map((item: CartItemType) => (
                <CartItem
                  image={item.image}
                  productName={item.productName}
                  quantity={item.quantity}
                  price={item.price}
                  totalPrice={item.totalPrice}
                  productId={item.productId}
                  key={item.productId}
                />
              ))
            ) : (
              <tr className="6">
                <td colSpan={6} className="text-slate-500 py-8 text-center">
                  No Items Were Added
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Cart;
