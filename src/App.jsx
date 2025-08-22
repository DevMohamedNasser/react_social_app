import { RouterProvider } from "react-router-dom";
import "./App.css";
import { router } from "./Routing/AppRoutes";
import AuthContextProvider from "./Components/Context/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ToastContainer } from "react-toastify";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
        <RouterProvider router={router} />
        <ReactQueryDevtools initialIsOpen={false} />
        <ToastContainer />
      </AuthContextProvider>
    </QueryClientProvider>
  );
}

export default App;
