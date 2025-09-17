import { useState } from "react";

import { LuFilter } from "react-icons/lu";
import Product from "../components/Product";

const Home = () => {
  const [search, setSearch] = useState<string>("");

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
          onChange={(e) => setSearch(e.target.value)}
        />
        <button>
          <LuFilter className="text-4xl text-gray-300 hover:text-red-300" />
        </button>
      </div>
      <div className="grid grid-cols-1 gap-8 mt-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
        <Product name="Printed T-shirt" price="12.55" img="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=634&q=80" />
        <Product name="Slub jersey T-shirt" price="18.70" img="https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=966&q=80" />
        <Product name="T-shirt with a motif" price="16.55" img="https://images.unsplash.com/photo-1603320409990-02d834987237?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80" />
        <Product name="Art T-shirt" price="12.55" img="https://images.unsplash.com/photo-1603320410149-db26b12d5c2b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=634&q=80" />
        <Product name="Printed T-shirt" price="12.55" img="https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=634&q=80" />
        <Product name="Slub jersey T-shirt" price="18.70" img="https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=966&q=80" />
        <Product name="T-shirt with a motif" price="16.55" img="https://images.unsplash.com/photo-1603320409990-02d834987237?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80" />
        <Product name="Art T-shirt" price="12.55" img="https://images.unsplash.com/photo-1603320410149-db26b12d5c2b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=634&q=80" />
      </div>
    </div>
  );
};

export default Home;
