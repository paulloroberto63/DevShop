import { createBrowserRouter } from "react-router";
import { Home } from "./pages/home";
import { Cart } from "./pages/cart";
import { Details } from "./pages/details";

import { Layout } from "./components/layout";

const router = createBrowserRouter([
  {
    element: <Layout/>,
    children: [
      {
        path: "/",
        element: <Home/>
      },
      {
        path: "/cart",
        element: <Cart/>
      },
      {
        path: "details/:id",
        element: <Details />
      }
    ]
  }
])

export { router};