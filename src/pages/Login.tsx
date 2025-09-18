import { useState } from "react";
import { useNavigate } from "react-router-dom";

import useLogin from "../hooks/useLogin";

const Login = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const { login, loading, error } = useLogin();

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    login(email, password);
  };

  const disabled = !email || !password || loading;

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col sm:justify-center items-center pt-6 sm:pt-0">
      <div className="w-full sm:max-w-md p-5 mx-auto">
        <h2 className="mb-12 text-center text-3xl md:text-5xl font-extrabold">
          Welcome.
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1" htmlFor="email">
              Email-Address
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              id="email"
              type="email"
              name="email"
              className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 mt-1 block w-full"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1" htmlFor="password">
              Password
            </label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              id="password"
              type="password"
              name="password"
              autoComplete="off"
              className="py-2 px-3 border border-gray-300 focus:border-red-300 focus:outline-none focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-md shadow-sm disabled:bg-gray-100 mt-1 block w-full"
            />
            {error && (
              <span className="text-xs text-red-600 font-semibold font-stretch-extra-expanded">
                @{error}
              </span>
            )}
          </div>
          <div className="mt-6 flex items-center justify-end">
            <button
              onClick={() => navigate("/reset-password")}
              type="button"
              className="text-sm cursor-pointer"
            >
              {" "}
              Forgot your password?{" "}
            </button>
          </div>
          <div className="mt-6">
            <button
              disabled={disabled}
              type="submit"
              className="w-full inline-flex items-center justify-center px-4 py-2 bg-red-600 border border-transparent rounded-md font-semibold capitalize text-white hover:bg-red-700 active:bg-red-700 focus:outline-none focus:border-red-700 focus:ring focus:ring-red-200 disabled:opacity-25 disabled:hover:bg-red-600 transition"
            >
              {loading ? "Loading" : "Login"}
            </button>
          </div>
          <div className="mt-6 text-center">
            <button
              type="button"
              className="underline cursor-pointer"
              onClick={() => navigate("/register")}
            >
              Sign up for an account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
