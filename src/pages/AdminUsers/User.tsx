import { format } from "date-fns";

import type { User as UserType } from "../../types/user.type";

const User = (Props: UserType) => {
  return (
    <tr key={Props.uid} className="text-gray-700">
      <td className="px-4 py-3 border">
        <div className="flex items-center text-sm">
          <div>
            <p className="font-semibold text-black">{Props.email}</p>
            <p className="text-xs text-gray-600">{Props.uid}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 border">
        <div className="flex items-center text-sm">
          <div className="relative w-8 h-8 mr-3 rounded-full">
            <img
              className="object-cover w-full h-full rounded-full"
              src="https://static.vecteezy.com/system/resources/previews/005/544/718/non_2x/profile-icon-design-free-vector.jpg"
              alt=""
              loading="lazy"
            />
            <div
              className="absolute inset-0 rounded-full shadow-inner"
              aria-hidden="true"
            ></div>
          </div>
          <div>
            <p className="font-semibold text-black">{Props.fullName}</p>
            <p className="text-xs text-gray-600">@{Props.username}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3 text-xs border">
        {Props.admin ? (
          <span className="px-2 py-1 font-semibold leading-tight text-green-700 bg-green-100 rounded-sm">
            {" "}
            Admin{" "}
          </span>
        ) : (
          <span className="px-2 py-1 font-semibold leading-tight text-orange-700 bg-red-100 rounded-sm">
            {" "}
            Not Admin{" "}
          </span>
        )}
      </td>
      <td className="px-4 py-3 text-sm border">
        {format(Props.createdAt?.toDate() || new Date(), "dd/MM/yyyy")}
      </td>
    </tr>
  );
};

export default User;
