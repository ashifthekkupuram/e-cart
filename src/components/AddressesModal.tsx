import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import type { RootState } from "../redux/store";
import { closeAddressesModal } from "../redux/slices/modalsSlice";
import Address from "./Address";

const AddressesModal = () => {
  const addresses = useSelector((state: RootState) => state.user.addresses);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const openAddAddress = () => {
    dispatch(closeAddressesModal());
    navigate("/add-address");
  };

  const disabled = addresses.length > 3;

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
        <div className="flex shrink-0 items-center pb-4 text-xl font-medium text-slate-800">
          Addresses
        </div>
        {addresses.length > 0 ? (
          <div className="flex flex-col gap-1">
            {addresses.map((address, index) => {
              return (
                <Address
                  key={index}
                  fullName={address.fullName}
                  phoneNumber={address.phoneNumber}
                  addressLine1={address.addressLine1}
                  addressLine2={address.addressLine2}
                  state={address.state}
                  town={address.town}
                  pin={address.pin}
                />
              );
            })}
          </div>
        ) : (
          <div className="relative border-t border-slate-200 py-4 leading-normal text-slate-600 font-light text-center">
            No Address were added
          </div>
        )}
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          <button
            onClick={() => dispatch(closeAddressesModal())}
            data-dialog-close="true"
            className="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
            type="button"
          >
            Close
          </button>
          <button
            onClick={openAddAddress}
            disabled={disabled}
            data-dialog-close="true"
            className="rounded-md bg-red-500 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg focus:bg-red-600 focus:shadow-none active:bg-red-600 hover:bg-red-600 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
            type="button"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddressesModal;
