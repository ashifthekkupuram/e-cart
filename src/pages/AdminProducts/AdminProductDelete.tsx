import useDeleteProduct from "../../hooks/useDeleteProduct";

type Props = {
  uid: string;
  productName: string;
  setDelete: React.Dispatch<
    React.SetStateAction<{
      id: string;
      productName: string;
    } | null>
  >;
};

const AdminProductDelete = ({ uid, productName, setDelete }: Props) => {
  const { delete_product, loading } = useDeleteProduct();

  return (
    <div
      data-dialog-backdrop="modal"
      data-dialog-backdrop-close="true"
      className="fixed inset-0 z-[999] grid h-screen w-full place-items-center 60/bg-black backdrop-blur-sm transition-opacity duration-300"
    >
      <div
        data-dialog="modal"
        className="relative m-4 p-4 min-w-[90%] max-w-[90%] md:min-w-[40%] md:max-w-[40%] rounded-lg bg-white shadow-sm"
      >
        <h1 className="mt-2 p-2 text-xl font-semibold">
          Are you sure you wanna delete{" "}
          <span className="font-bold">{productName}</span>?
        </h1>
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          <button
            onClick={() => setDelete(null)}
            data-dialog-close="true"
            className="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            type="button"
          >
            Close
          </button>
          <button
            disabled={loading}
            onClick={() => delete_product(uid, setDelete)}
            data-dialog-close="true"
            className="rounded-md bg-red-500 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-red-600 focus:shadow-none active:bg-red-600 hover:bg-red-600 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
            type="button"
          >
            {loading ? "Loading.." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminProductDelete;
