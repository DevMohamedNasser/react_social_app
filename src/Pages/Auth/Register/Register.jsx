import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import {
  Alert,
  Button,
  Datepicker,
  Label,
  Radio,
  TextInput,
} from "flowbite-react";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as z from "zod";
import ValidationError from "../../../Components/Shared/ValidationError";
import AppBtn from "../../../Components/Shared/AppBtn";
import { ToastContainer, Bounce, toast } from "react-toastify";
import { HiInformationCircle } from "react-icons/hi";

// As more normalize
const defaultValues = {
  name: "",
  email: "",
  password: "",
  rePassword: "",
  dateOfBirth: "",
  gender: "",
};

const schema = z
  .object({
    name: z
      .string({ message: "Name is required." })
      .min(3, { message: "Name must be at least 3 chars." }),
    email: z.email({ message: "Invalid email address." }),
    password: z
      .string()
      .min(8, { message: "Must be at least 8 chars" })
      .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, {
        message:
          "Must includes an uppercase letter, a lowercase letter, a number, and a special char.",
      }),
    rePassword: z.string(),

    dateOfBirth: z.string({ message: "Choose a date." }),
    gender: z.enum(["male", "female"], { message: "Choose ur gender." }),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match.",
    path: ["rePassword"],
  });

export default function Register() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    control,
  } = useForm({
    defaultValues,
    resolver: zodResolver(schema),
    mode: "onTouched",
  });

  async function collectData(data) {
    console.log(data);

    try {
      const { data: response, status } = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/signup`,
        data
      );
      // console.log(response, status)
      setApiError(null);

      if (response.message === "success") {
        // Go to login page
        navigate("/login");

        toast.success("Success!", {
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
      } else throw new Error(response.error, status);
    } catch (error) {
      // console.log(error.response.data.error);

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
    <section className='my-12'>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />

      <div className="container">
        <div className=" max-w-lg mx-auto p-8 shadow-lg rounded-xl dark:bg-gray-800 ">
          <h1 className="text-center pb-5">Register</h1>

          {apiError && (
            <Alert className="my-4" color="failure" icon={HiInformationCircle}>
              <span className="font-medium">Info alert!</span> {apiError}
            </Alert>
          )}

          <form
            onSubmit={handleSubmit(collectData)}
            className="flex flex-col gap-4"
          >
            {/* ___________ email ___________ */}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="email1">Your email</Label>
              </div>
              <TextInput
                id="email1"
                type="text"
                placeholder="name@gmail.com"
                {...register("email", { required: "Required" })}
              />
              <ValidationError error={errors.email?.message} />
            </div>

            {/* ___________ name ___________ */}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="name">Your name</Label>
              </div>
              <TextInput
                id="name"
                type="text"
                placeholder="Mohamed Nasser"
                {...register("name")}
              />
              {/* <p className="text-red-500">{errors.name?.message}</p> */}
              <ValidationError error={errors.name?.message} />
            </div>

            {/* ___________ password ___________ */}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="name">Your password</Label>
              </div>
              <TextInput
                id="password"
                type="password"
                placeholder="*********"
                {...register("password")}
              />
              <ValidationError error={errors.password?.message} />{" "}
            </div>

            {/* ___________ confirm password ___________ */}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="rePassword">Confirm password</Label>
              </div>
              <TextInput
                id="rePassword"
                type="password"
                placeholder="*********"
                {...register("rePassword")}
              />
              <ValidationError error={errors.rePassword?.message} />
            </div>

            {/* ___________ Date of birth ___________ */}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="dateOfBirth">Date of birth</Label>
              </div>
              {/* <TextInput
                id="dateOfBirth"
                type="date"
                {...register("dateOfBirth")}
              />
              <ValidationError error={errors.dateOfBirth?.message} /> */}

              <Controller
                name="dateOfBirth"
                control={control}
                render={({ field }) => (
                  <Datepicker
                    {...field}
                    value={field.value ? new Date(field.value) : new Date()}
                    onChange={(date) => {
                      if (date) {
                        const formattedDate = new Date(date)
                          .toLocaleDateString("en-US", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                          })
                          .replaceAll("/", "-");

                        field.onChange(formattedDate);

                        return field.onChange(formattedDate)
                      }
                    }}
                  />
                )}
              />
            </div>

            {/* ___________ Gender ___________ */}
            <div className="mb-2 flex max-w-md flex-col gap-2">
              <Label htmlFor="gender">Gender</Label>
              <div className="flex items-center gap-4">
                <Radio
                  id="male"
                  name="gender"
                  value="male"
                  {...register("gender")}
                />
                <Label htmlFor="male">Male</Label>
              </div>
              <div className="flex items-center gap-4">
                <Radio
                  id="Female"
                  name="gender"
                  value="female"
                  {...register("gender")}
                />
                <Label htmlFor="Female">Female</Label>
              </div>
              <ValidationError error={errors.gender?.message} />
            </div>

            <AppBtn
              isLoading={isSubmitting}
              disabled={!isValid}
            >
              Submitttttt
            </AppBtn>
          </form>
        </div>
      </div>
    </section>
  );
}
