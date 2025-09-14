import { useDispatch } from "react-redux";
import { signOut } from "firebase/auth";
import toast from "react-hot-toast";

import { auth } from "../firebase/config";
import { logout } from "../redux/slices/userSlice";

const Home = () => {
  const dispatch = useDispatch();

  const onLogout = async () => {
    try {
      await signOut(auth);
      dispatch(logout());
      toast.success("Logged out");
    } catch (error) {}
  };

  return (
    <div>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
};

export default Home;
