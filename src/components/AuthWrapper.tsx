import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { getDoc, doc } from "firebase/firestore";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { auth, db } from "../firebase/config";
import { setAuth } from "../redux/slices/userSlice";

import Loading from "./Loading";

const AuthWrapper = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setLoading(true);
      if (!currentUser) {
        setLoading(false);
        return;
      }
      const response = await getDoc(doc(db, "users", currentUser.uid));
      if (!response.exists()) {
        setLoading(false);
        return;
      }
      const user = response.data();
      dispatch(
        setAuth({
          uid: currentUser.uid,
          email: currentUser.email || "",
          username: user.username,
          fullName: user.fullName,
          admin: user.admin,
          addresses: user.addresses,
          createdAt: user.createdAt,
        })
      );
      navigate("/home");
      setLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return loading ? <Loading /> : <Outlet />;
};

export default AuthWrapper;
