import { collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../firebase/config";
import type { User } from "../types/user.type";

const useGetUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const get_users = async () => {
    setLoading(true);
    setUsers([]);
    try {
      const response = await getDocs(collection(db, "users"));

      const data: User[] = response.docs.map((doc) => {
        return { ...(doc.data() as User) };
      });

      setUsers(data);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    get_users();
  }, []);

  return { users, get_users, loading };
};

export default useGetUsers;
