import { useDispatch, useSelector } from "react-redux";

import { LuFilter } from "react-icons/lu";
import { ImSpinner2 } from "react-icons/im";

import Product from "../components/Product";
import useGetProducts from "../hooks/useGetProducts";
import type { RootState } from "../redux/store";
import { setSearch } from "../redux/slices/filterSlice";

const Home = () => {
  const search = useSelector((state: RootState) => state.filter.search);

  const dispatch = useDispatch();

  const { products, loading, error } = useGetProducts();

  return (
    <div className="flex flex-col w-full py-2 px-2 md:px-12">
      <div className="flex items-center justify-center gap-2 w-full">
        <input
          className="py-2 px-2 border-2 rounded border-gray-300 focus:border-red-300 outline-0 w-full"
          value={search}
          type="text"
          name="search"
          id="id"
          placeholder="Search"
          onChange={(e) => dispatch(setSearch({ search: e.target.value }))}
        />
        <button>
          <LuFilter className="text-4xl text-gray-300 hover:text-red-300" />
        </button>
      </div>
      {loading ? (
        <div className="flex w-full items-center justify-center mt-8">
          <ImSpinner2 className="text-5xl animate-spin text-red-600" />
        </div>
      ) : error ? (
        <div className="flex w-full items-center justify-center mt-8">
          <span className="text-red-600 font-light text-2xl">{error}</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 mt-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
          {products.map((product) => (
            <Product
              name={product.name}
              images={product.images}
              price={product.price}
              key={product.uid}
              categories={product.categories}
              createdAt={product.createdAt}
              description={product.description}
              uid={product.uid}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
