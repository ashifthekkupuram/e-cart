import { useState } from "react";

import useAddAddress from "../hooks/useAddAddress";

const AddAddress = () => {
  const [fullName, setFullName] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [address1, setAddress1] = useState<string>("");
  const [address2, setAddress2] = useState<string>("");
  const [state, setState] = useState<string>("");
  const [town, setTown] = useState<string>("");
  const [pin, setPin] = useState<string>("");

  const { add_address, loading, error } = useAddAddress();

  const handleSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    let address;
    if (address2) {
      address = {
        fullName,
        phoneNumber,
        addressLine1: address1,
        addressLine2: address2,
        state,
        town,
        pin,
      };
    } else {
      address = {
        fullName,
        phoneNumber,
        addressLine1: address1,
        state,
        town,
        pin,
      };
    }
    add_address(address);
  };

  const disabled =
    !fullName ||
    !phoneNumber ||
    !address1 ||
    !state ||
    !town ||
    !pin ||
    loading;

  return (
    <div className="flex flex-col bg-gray-100 shadow-xl">
      <div className="flex items-center justify-center p-12">
        <div className="mx-auto w-full max-w-[550px]">
          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label
                htmlFor="fullName"
                className="mb-3 block text-base font-medium text-[#07074D]"
              >
                Full Name
              </label>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                type="text"
                name="fullName"
                id="fullName"
                placeholder="Full Name"
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
              />
            </div>
            <div className="mb-5">
              <label
                htmlFor="phoneNumber"
                className="mb-3 block text-base font-medium text-[#07074D]"
              >
                Phone Number
              </label>
              <input
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                type="tel"
                name="phoneNumber"
                id="phoneNumber"
                placeholder="Full Name"
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
              />
            </div>

            <div className="mb-5">
              <label
                htmlFor="addressLine1"
                className="mb-3 block text-base font-medium text-[#07074D]"
              >
                Address Line 1
              </label>
              <textarea
                value={address1}
                onChange={(e) => setAddress1(e.target.value)}
                rows={2}
                name="addressLine1"
                id="addressLine1"
                placeholder="Address Line 1"
                className="w-full resize-none rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
              ></textarea>
            </div>
            <div className="mb-5">
              <label
                htmlFor="addressLine2"
                className="mb-3 block text-base font-medium text-[#07074D]"
              >
                Address Line 2(Optional)
              </label>
              <textarea
                value={address2}
                onChange={(e) => setAddress2(e.target.value)}
                rows={2}
                name="addressLine2"
                id="addressLine2"
                placeholder="Address Line 2"
                className="w-full resize-none rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
              ></textarea>
            </div>
            <div className="mb-5">
              <label
                htmlFor="state"
                className="mb-3 block text-base font-medium text-[#07074D]"
              >
                State
              </label>
              <input
                value={state}
                onChange={(e) => setState(e.target.value)}
                type="tel"
                name="state"
                id="state"
                placeholder="State"
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
              />
            </div>
            <div className="mb-5">
              <label
                htmlFor="town"
                className="mb-3 block text-base font-medium text-[#07074D]"
              >
                Town
              </label>
              <input
                value={town}
                onChange={(e) => setTown(e.target.value)}
                type="tel"
                name="town"
                id="town"
                placeholder="Town"
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
              />
            </div>
            <div className="mb-5">
              <label
                htmlFor="pin"
                className="mb-3 block text-base font-medium text-[#07074D]"
              >
                PIN
              </label>
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                type="tel"
                name="pin"
                id="pin"
                placeholder="PIN"
                className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md"
              />
              {error && (
                <span className="text-xs text-red-600 font-semibold font-stretch-extra-expanded">
                  {error}
                </span>
              )}
            </div>
            <div>
              <button
                disabled={disabled}
                type="submit"
                className="hover:shadow-form rounded-md bg-red-500 focus:bg-red-600 focus:shadow-none active:bg-red-600 hover:bg-red-600 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none py-3 px-8 text-base font-semibold text-white outline-none"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddAddress;
