import { ImSpinner2 } from "react-icons/im";

const Loading = () => {
  return (
    <div className="flex justify-center items-center h-screen w-full">
      <ImSpinner2 className="text-5xl animate-spin text-red-600" />
    </div>
  );
};

export default Loading;
