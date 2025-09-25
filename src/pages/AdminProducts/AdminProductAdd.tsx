import { useState } from "react";

import useAddProduct from "../../hooks/useAddProduct";

type Props = {
  setAdd: React.Dispatch<React.SetStateAction<boolean>>;
};

const AdminProductAdd = ({ setAdd }: Props) => {
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [categories, setCategories] = useState<string[]>([]);
  const [price, setPrice] = useState<number>(1.0);
  const [images, setImages] = useState<FileList | null>(null);

  const { add_product, loading, error } = useAddProduct();

  const clearState = () => {
    setName("");
    setDescription("");
    setCategories([]);
    setPrice(0);
    setImages(null);
  };

  const handleSubmit = () => {
    if (images) {
      add_product(name, description, price, categories, images, clearState);
    }
  };

  const handleMultipleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files && event.target.files.length > 0) {
      setImages(event.target.files);
    } else {
      setImages(null);
    }
  };

  const handleRemoveImage = (image: File) => {
    if (images && images.length > 0) {
      const newImages = Array.from(images).filter((img) => img !== image);
      const dataTransfer = new DataTransfer();
      newImages.forEach((file) => dataTransfer.items.add(file));
      setImages(newImages.length > 0 ? dataTransfer.files : null);
    }
  };

  const disabled =
    !name ||
    !description ||
    !price ||
    !images ||
    !(images.length > 0) ||
    loading;

  return (
    <div
      data-dialog-backdrop="modal"
      data-dialog-backdrop-close="true"
      className="fixed inset-0 z-[999] grid h-screen w-full place-items-center 60/bg-black backdrop-blur-sm transition-opacity duration-300"
    >
      <div
        data-dialog="modal"
        className="relative m-4 p-4 min-w-[90%] max-w-[90%] md:min-w-[40%] md:max-w-[40%] rounded-lg bg-white shadow-sm overflow-y-auto"
      >
        <h1 className="text-xl font-bold mt-2">Add Product</h1>
        <form className="overflow-y-auto">
          <div className="mb-4">
            <label className="block mb-1" htmlFor="name">
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              id="name"
              type="text"
              name="name"
              className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 mt-1 block w-full"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1" htmlFor="description">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              name="description"
              id="description"
              className="w-full resize-none rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
            ></textarea>
          </div>
          <div className="mb-4">
            <label className="block mb-1" htmlFor="price">
              Price
            </label>
            <input
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              id="price"
              type="number"
              name="price"
              className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 mt-1 block w-full"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1" htmlFor="categories">
              Categories
            </label>
            <div className="flex gap-2 w-full">
              <input
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                id="categories"
                type="text"
                name="categories"
                className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 mt-1 block w-full"
              />
              <button
                disabled={!category}
                onClick={() => {
                  setCategories((prev) => [...prev, category]);
                  setCategory("");
                }}
                className="rounded-md bg-red-500 py-2 px-4 border border-transparent text-center text-xs text-white transition-all shadow-md hover:shadow-lg focus:bg-red-600 focus:shadow-none active:bg-red-600 hover:bg-red-600 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              >
                +
              </button>
            </div>
            <div className="flex gap-2 p-2">
              {categories.map((category) => (
                <div className="text-gray-800 capitalize pl-2 py-1 px-1 bg-slate-300 rounded-2xl">
                  {category}{" "}
                  <button
                    onClick={() =>
                      setCategories((prev) =>
                        prev.filter((cat) => cat !== category)
                      )
                    }
                    className=" bg-slate-500 ml-2 px-2 py-1 rounded-2xl text-white text-center hover:bg-slate-700 transition"
                  >
                    x
                  </button>{" "}
                </div>
              ))}
            </div>
          </div>
          <div className="mb-4">
            <label className="block mb-1" htmlFor="images">
              Images
            </label>
            <input
              onChange={handleMultipleImageChange}
              id="images"
              multiple
              type="file"
              name="images"
              accept="image/*"
              className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 mt-1 block w-full"
            />
            <div className="flex gap-2 p-2">
              {images &&
                Array.from(images).map((image) => (
                  <div className="relative">
                    <img
                      key={image.name}
                      src={URL.createObjectURL(image)}
                      className="h-26 w-26"
                    />
                    <button
                      className="flex justify-center items-center absolute top-1 right-2 text-white text-xs bg-red-500 p-1 rounded-full hover:bg-red-600 transition"
                      type="button"
                      onClick={() => handleRemoveImage(image)}
                    >
                      X
                    </button>
                  </div>
                ))}
            </div>
            {error && (
              <span className="text-xs text-red-600 font-semibold font-stretch-extra-expanded">
                @{error}
              </span>
            )}
          </div>
        </form>
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          <button
            onClick={() => setAdd(false)}
            data-dialog-close="true"
            className="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            type="button"
          >
            Close
          </button>
          <button
            onClick={handleSubmit}
            disabled={disabled}
            data-dialog-close="true"
            className="rounded-md bg-red-500 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-red-600 focus:shadow-none active:bg-red-600 hover:bg-red-600 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
            type="button"
          >
            {loading ? "Loading.." : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminProductAdd;
