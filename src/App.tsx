import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Components
import AuthWrapper from "./components/AuthWrapper";
import AuthRequired from "./components/AuthRequired";
import AuthRedirect from "./components/AuthRedirect";

//Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthWrapper />,
      children: [
        {
          path: "/",
          element: <AuthRequired />,
          children: [
            // Auth Required
            {
              path: "/",
              element: <Home />,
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
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
