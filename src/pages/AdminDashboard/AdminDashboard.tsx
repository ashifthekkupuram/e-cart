import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";

import {
  MdGroup,
  MdShoppingCart,
  MdAssessment,
  MdShoppingBag,
} from "react-icons/md";

import { db } from "../../firebase/config";
import Card from "./Card";

const AdminDashboard = () => {
  const [users, setUsers] = useState<number>(0);
  const [products, setProducts] = useState<number>(0);
  const [orders, setOrders] = useState<number>(0);
  const [sales, setSales] = useState<number>(0);

  useEffect(() => {
    const getCounts = async () => {
      try {
        const usersCount = await getDocs(collection(db, "users"));
        const productsCount = await getDocs(collection(db, "products"));
        const ordersCount = await getDocs(collection(db, "orders"));

        setUsers(usersCount.size);
        setProducts(productsCount.size);
        setOrders(ordersCount.size);

        let sales: number = 0;
        ordersCount.forEach((doc) => {
          sales = sales + Number(doc.data().totalPrice);
        });
        setSales(Number(sales.toFixed(2)));
      } catch (error) {}
    };
    getCounts();
  }, []);

  return (
    <div className="p-4 xl:ml-80">
      <nav className="block w-full max-w-full bg-transparent text-white shadow-none rounded-xl transition-all px-0 py-1">
        <div className="flex flex-col-reverse justify-between gap-6 md:flex-row md:items-center">
          <div className="capitalize">
            <nav aria-label="breadcrumb" className="w-max">
              <ol className="flex flex-wrap items-center w-full bg-opacity-60 rounded-md bg-transparent p-0 transition-all">
                <li className="flex items-center text-blue-gray-900 antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-light-blue-500">
                  <a href="#">
                    <p className="block antialiased font-sans text-sm leading-normal text-blue-900 font-normal opacity-50 transition-all hover:text-blue-500 hover:opacity-100">
                      dashboard
                    </p>
                  </a>
                  <span className="text-gray-500 text-sm antialiased font-sans font-normal leading-normal mx-2 pointer-events-none select-none">
                    /
                  </span>
                </li>
                <li className="flex items-center text-blue-900 antialiased font-sans text-sm font-normal leading-normal cursor-pointer transition-colors duration-300 hover:text-blue-500">
                  <p className="block antialiased font-sans text-sm leading-normal text-blue-gray-900 font-normal">
                    home
                  </p>
                </li>
              </ol>
            </nav>
            <h6 className="block antialiased tracking-normal font-sans text-base font-semibold leading-relaxed text-gray-900">
              home
            </h6>
          </div>
          <div className="flex items-center">
            <div className="mr-auto md:mr-4 md:w-56">
              <div className="w-full min-w-[200px] h-10">
                <input
                  className="peer w-full h-full bg-transparent text-gray-700 font-sans font-normal outline-0 focus:outline-0 disabled:bg-blue-gray-50 disabled:border-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 border focus:border-2 text-sm px-3 py-2.5 rounded-[7px] border-blue-gray-200 focus:border-blue-500"
                  placeholder="Type Here"
                />
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="mt-12">
        <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4">
          <Card
            title="Users"
            value={`${users}`}
            color="from-blue-600 to-blue-400 shadow-blue-500/40"
            description="Thriving Base of Customers"
          >
            <MdGroup className="text-3xl" />
          </Card>
          <Card
            title="Products"
            value={`${products}`}
            color="from-pink-600 to-pink-400 shadow-pink-500/40"
            description="Total Collection of Products"
          >
            <MdShoppingBag className="text-3xl" />
          </Card>
          <Card
            title="Orders"
            value={`${orders}`}
            color="from-green-600 to-green-400 shadow-green-500/40"
            description="Total Volume of Orders"
          >
            <MdShoppingCart className="text-3xl" />
          </Card>
          <Card
            title="Sales"
            value={`$${sales}`}
            color="from-orange-600 to-orange-400 shadow-orange-500/40"
            description="Total Surge of Sales"
          >
            <MdAssessment className="text-3xl" />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
