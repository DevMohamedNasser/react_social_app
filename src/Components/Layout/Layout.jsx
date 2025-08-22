import React from "react";
import { Outlet } from "react-router-dom";
import AppNav from "./Navbar/Navbar";
import AppFoot from "./Footer/Footer";
import { Offline, Online } from "react-detect-offline";
import { Toast, ToastToggle } from "flowbite-react";
import { HiCheck, HiExclamation, HiX } from "react-icons/hi";

export default function Layout() {
  return (
    <main className="dark:bg-gray-900 dark:text-gray-100">
      {/* <Online>
        <Toast className="fixed top-20 end-4 z-50 shadow-lg">
          <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-500 dark:bg-green-800 dark:text-green-200">
            <HiCheck className="h-5 w-5" />
          </div>
          <div className="ml-3 text-sm font-normal">
            U are online.
          </div>
          <ToastToggle />
        </Toast>
      </Online> */}

      <Offline>
        <Toast className="fixed top-20 end-4 z-50 shadow-lg">
          <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-500 dark:bg-red-800 dark:text-red-200">
            <HiX className="h-5 w-5" />
          </div>
          <div className="ml-3 text-sm font-normal">U are offline.</div>
          <ToastToggle />
        </Toast>
      </Offline>

      <AppNav />

      <div className="min-h-screen">
        <Outlet />
      </div>

      <AppFoot />
    </main>
  );
}
