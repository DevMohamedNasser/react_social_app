import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Alert, Button, Label, TextInput } from "flowbite-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as z from "zod";
import { Bounce, toast, ToastContainer } from "react-toastify";
import { HiInformationCircle } from "react-icons/hi";
import ValidationError from "../Components/Shared/ValidationError";
import AppBtn from "../Components/Shared/AppBtn";
import { useState } from "react";
import { Helmet } from "react-helmet";

const defaultValues = {
  password: "",
  newPassword: "",
};

const schema = z.object({
  newPassword: z
    .string()
    .min(8, { message: "Must be at least 8 chars" })
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message:
        "Must includes an uppercase letter, a lowercase letter, a number, and a special char.",
    }),

  password: z
    .string()
    .min(8, { message: "Must be at least 8 chars" })
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message:
        "Must includes an uppercase letter, a lowercase letter, a number, and a special char.",
    }),
});

export default function ChangePass() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    reset,
  } = useForm({
    defaultValues,
    resolver: zodResolver(schema),
    mode: "onTouched",
  });

  <Helmet>
    <title>Change Password</title>
  </Helmet>

  async function onSubmit(data) {
    console.log(data);

    try {
      const { data: response } = await axios.patch(
        `${import.meta.env.VITE_BASE_URL}/users/change-password`,
        data,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      setApiError(null);

      if (response.message === "success") {
        localStorage.removeItem("token");
        navigate("/login");
        console.log(response.message);
        toast.success(response.message, {
          theme: "colored",
        });
      }
    } catch (error) {
      console.log(error);
      setApiError(error.response.data.error);
      reset();
      toast.error(error.response.data.error, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      });
    }
  }

  return (
    <section className="px-4 py-12">
      <ToastContainer />
      <div className=" max-w-lg mx-auto p-8 shadow-lg rounded-xl dark:bg-gray-800 ">
        <h1 className="text-center pb-5">Change Password</h1>

        {apiError && (
          <Alert className="my-4" color="failure" icon={HiInformationCircle}>
            <span className="font-medium">Info alert!</span> {apiError}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {/* ___________ Password ___________ */}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="Password">Your password</Label>
            </div>
            <TextInput
              id="Password"
              type="password"
              placeholder="***********"
              {...register("password")}
            />

            <ValidationError error={errors.password?.message} />
          </div>

          {/* ___________ New Password ___________ */}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="Password">Your password</Label>
            </div>
            <TextInput
              id="Password"
              type="password"
              placeholder="***********"
              {...register("newPassword")}
            />

            <ValidationError error={errors.newPassword?.message} />
          </div>

          <AppBtn isLoading={isSubmitting} disabled={!isValid}>
            Confirm
          </AppBtn>
        </form>
      </div>
    </section>
  );
}
