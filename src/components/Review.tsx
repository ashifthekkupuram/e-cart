import { format } from "date-fns";

import type { DisplayReview } from "../types/product.type";
import { ReactStars } from "new-react-stars";

const Review = (Props: DisplayReview) => {
  return (
    <div className="flex flex-col justify-center items-center gap-3 bg-slate-100 rounded w-full px-4 py-4">
      <div className="flex justify-between items-center w-full">
        <div className="flex justify-center items-center gap-2">
          <img
            src="https://static.vecteezy.com/system/resources/previews/005/544/718/non_2x/profile-icon-design-free-vector.jpg"
            alt={Props.userName}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-sm text-slate-600">{Props.userName}</span>
        </div>
        <ReactStars value={Props.rating} edit={false} />
      </div>
      <div className="flex flex-col justify-center items-start gap-2 w-full">
        <h3 className="text-2xl font-semibold">{Props.title}</h3>
        <p className="text-slate-600">{Props.description}</p>
        <span className="text-slate-500 text-xs" >{format(Props.createdAt.toDate(), "d MMM yyyy K:mm aaa")}</span>
      </div>
    </div>
  );
};

export default Review;
