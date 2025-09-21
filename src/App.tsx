import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";

// Components
import AuthWrapper from "./components/AuthWrapper";
import AuthRequired from "./components/AuthRequired";
import AuthRedirect from "./components/AuthRedirect";
import NavbarContainer from "./components/NavbarContainer";

//Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LandingPage from "./pages/LandingPage";
import ResetPassword from "./pages/ResetPassword";
import ConfirmResetPassword from "./pages/ConfirmResetPassword";
import Profile from "./pages/Profile";
import AddAddress from "./pages/AddAddress";
import Cart from "./pages/Cart";
import OrderDetail from "./pages/OrderDetail";
import ProductDetail from "./pages/ProductDetail";

//Others
import store from "./redux/store";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthWrapper />,
      children: [
        {
          path: "/",
          element: <NavbarContainer />,
          children: [
            {
              path: "/home",
              element: <Home />,
            },
            {
              path: "/product/:productId",
              element: <ProductDetail />,
            },
          ],
        },
        {
          path: "/",
          element: <AuthRequired />,
          children: [
            // Auth Required
            {
              path: "/",
              element: <NavbarContainer />,
              children: [
                {
                  path: "/profile",
                  element: <Profile />,
                },
                {
                  path: "/add-address",
                  element: <AddAddress />,
                },
                {
                  path: "/cart",
                  element: <Cart />,
                },
                {
                  path: "/order/:orderId",
                  element: <OrderDetail />,
                },
              ],
            },
          ],
        },
        {
          path: "/",
          element: <AuthRedirect />,
          children: [
            // Auth Redirect
            {
              path: "/login",
              element: <Login />,
            },
            {
              path: "/register",
              element: <Register />,
            },
            {
              path: "/reset-password",
              element: <ResetPassword />,
            },
            {
              path: "/confirm-reset-password",
              element: <ConfirmResetPassword />,
            },
            {
              path: "/",
              element: <LandingPage />,
            },
          ],
        },
      ],
    },
  ]);

  return (
    <Provider store={store}>
      <RouterProvider router={router} />
      <Toaster position="top-right" />
    </Provider>
  );
};

export default App;
