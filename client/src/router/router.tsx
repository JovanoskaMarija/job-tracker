import { createBrowserRouter } from "react-router-dom";
import JobsPage from "../pages/JobsPage";
import LoginPage from "../pages/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginPage />,
  },
  {
    path: "/jobs",
    element: <JobsPage />,
  },
]);
