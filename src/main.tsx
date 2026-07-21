import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { store } from "./app/store";
import "./index.css";
import LandingPage from "./pages/LandingPage";
import PostDetailsPage from "./pages/PostDetailsPage";
import AppLayout from "./components/layout/AppLayout";
import NewsletterPage from "./pages/NewsletterPage";

/** Application routes, all nested under the shared `AppLayout`. */
const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
      {
        path: "/blog/:id",
        element: <PostDetailsPage />,
      },
      {
        path: "/newsletter",
        element: <NewsletterPage />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
