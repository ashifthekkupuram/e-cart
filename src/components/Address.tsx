import type { Address as AddressType } from "../types/user.type";

import { LuDelete } from "react-icons/lu";

import useDeleteAddress from "../hooks/useDeleteAddress";

const Address = (Props: AddressType) => {
  const { delete_address, loading } = useDeleteAddress();

  const handleDelete = () => {
    if (Props.addressLine2) {
      delete_address(Props);
    } else {
      const { addressLine2, ...rest } = Props;
      delete_address({ ...rest });
    }
  };

  return (
    <p className="bg-gray-300 p-2 rounded">
      {Props.fullName}, {Props.addressLine1},{" "}
      {Props.addressLine2 && `${Props.addressLine2},`} {Props.state},{" "}
      {Props.town}, PIN: {Props.pin}, Phone Number: {Props.phoneNumber}
      <button
        disabled={loading}
        onClick={handleDelete}
        className="px-4 py-1 bg-red-500 focus:bg-red-600 focus:shadow-none active:bg-red-600 hover:bg-red-600 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none rounded float-end"
      >
        <LuDelete className="text-white text-xl" />
      </button>
    </p>
  );
};

export default Address;
