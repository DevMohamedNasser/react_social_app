import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Alert, Button, Label, TextInput } from "flowbite-react";
import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as z from "zod";
import ValidationError from "./../../../Components/Shared/ValidationError";
import AppBtn from "../../../Components/Shared/AppBtn";
import { Bounce, toast, ToastContainer } from "react-toastify";
import { HiInformationCircle } from "react-icons/hi";
import { AuthContext } from "../../../Components/Context/AuthContext";

const defaultValues = {
  email: "",
  password: "",
};

const schema = z.object({
  email: z.email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(8, { message: "Must be at least 8 chars" })
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
      message:
        "Must includes an uppercase letter, a lowercase letter, a number, and a special char.",
    }),
});

export default function Login() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);
  const {setToken} = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm({ defaultValues, resolver: zodResolver(schema), mode: "onTouched" });


  async function onSubmit(data) {
    console.log(data);

    try {
      const { data: response } = await axios.post(
        "https://linked-posts.routemisr.com/users/signin",
        data
      );
      setApiError(null);

      if (response.message === "success") {
        localStorage.setItem("token", response.token);
        navigate("/");
        setToken(response.token);
      }
    } catch (error) {
      // console.log(error);
      setApiError(error.response.data.error);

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
        <h1 className="text-center pb-5">Login</h1>

          {apiError && (
                      <Alert className="my-4" color="failure" icon={HiInformationCircle}>
                        <span className="font-medium">Info alert!</span> {apiError}
                      </Alert>
                    )}

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {/* ___________ email ___________ */}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email1">Your email</Label>
            </div>
            <TextInput
              id="email1"
              type="email"
              placeholder="name@gmail.com"
              {...register("email", { required: "Required" })}
            />
            <ValidationError error={errors.email?.message} />
          </div>

          {/* ___________ Password ___________ */}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="Password">Your password</Label>
            </div>
            <TextInput
              id="Password"
              type="password"
              placeholder="***********"
              // from react hook form
              // {...register("password", {
              //   required: "Password is required.",
              //   minLength: { value: 8, message: "Must be at least 8 chars" },
              //   pattern: {
              //     value:
              //       /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
              //     message:
              //       "Must includes an uppercase letter, a lowercase letter, a number, and a special char.",
              //   },
              // })}

              // from zod
              {...register("password")}
            />
            {/* {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )} */}
            <ValidationError error={errors.password?.message} />
          </div>

          {/* <Button type="submit">Submit</Button> */}
          <AppBtn isLoading={isSubmitting} disabled={!isValid}>
            Login
          </AppBtn>
        </form>
      </div>
        
    </section>
  );
}
