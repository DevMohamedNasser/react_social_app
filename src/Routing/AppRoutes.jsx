import React, { lazy, Suspense } from "react";
import { createHashRouter } from "react-router-dom"; // ✅ استخدم createHashRouter
import Layout from "../Components/Layout/Layout";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import NotFound from "../Pages/NotFound/NotFound";
import ProtectedRoutes from "./ProtectedRoutes";
import ProtectedAuthRoutes from "./ProtectedAuthRoutes";
import PostDetails from "../Pages/PostDetails/PostDetails";
import ChangePass from "../Modals/ChangePass";

const Posts = lazy(() => import("../Pages/Posts/Posts"));
const Profile = lazy(() => import("../Pages/Auth/Profile/Profile"));

export const router = createHashRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div className="text-3xl">Loading...</div>}>
              <Posts />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "posts",
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div className="text-3xl">Loading...</div>}>
              <Posts />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "profile",
        element: (
          <ProtectedRoutes>
            <Suspense fallback={<div className="text-3xl">Loading...</div>}>
              <Profile />
            </Suspense>
          </ProtectedRoutes>
        ),
      },
      {
        path: "posts/:id",
        element: (
          <ProtectedRoutes>
            <PostDetails />
          </ProtectedRoutes>
        ),
      },
      {
        path: "change-password",
        element: (
          <ProtectedRoutes>
            <ChangePass />
          </ProtectedRoutes>
        ),
      },
      {
        path: "login",
        element: (
          <ProtectedAuthRoutes>
            <Login />
          </ProtectedAuthRoutes>
        ),
      },
      {
        path: "register",
        element: (
          <ProtectedAuthRoutes>
            <Register />
          </ProtectedAuthRoutes>
        ),
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
