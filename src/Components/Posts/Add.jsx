import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  Button,
  Card,
  Checkbox,
  FileInput,
  HelperText,
  Label,
  Textarea,
  TextInput,
} from "flowbite-react";
import React, { useRef } from "react";
import { useForm } from "react-hook-form";
import { SlCloudUpload } from "react-icons/sl";
import { Bounce, toast } from "react-toastify";
import AppBtn from "../Shared/AppBtn";

export default function Add() {
  const uploadIn = useRef();
  // console.log(uploadIn);
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: addPost,
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries(["all-posts"]);
      queryClient.invalidateQueries(["user-posts"]);
      toast.success("Done!", {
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
    },
    onError: (error) => {
      console.log(error);
      toast.error("Something went wrong!", {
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
    },
  });

  const { register, handleSubmit, reset, formState: {isValid} } = useForm();

  async function addPost(data) {
    console.log(data.body, uploadIn.current.files[0]);
    const formData = new FormData();
    formData.append("body", data.body);
    if (uploadIn.current.files[0]) {
      formData.append("image", uploadIn.current.files[0]);
    }

    return await axios.post(
      `${import.meta.env.VITE_BASE_URL}/posts`,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  return (
    <section className="py-12">
      <div className="container lg:max-w-3xl mx-auto">
        <Card className="">
          <form onSubmit={handleSubmit(mutate)} className="flex flex-col gap-4">
            {/* <div>
              <div className="mb-2 block">
                <Label htmlFor="email1">Your email</Label>
              </div>
              <TextInput
                id="email1"
                type="email"
                placeholder="name@flowbite.com"
                required
              />
            </div> */}

            <div className="">
              <div className="mb-2 block">
                <Label htmlFor="comment">Post something</Label>
              </div>
              <div className="flex items-center gap-6">
                <Textarea
                  {...register("body")}
                  id="comment"
                  placeholder="Leave a comment..."
                    required
                  rows={4}
                />

                <FileInput
                  {...register("image")}
                  className="hidden"
                  ref={uploadIn}
                  id="file-upload-helper-text"
                />
                <SlCloudUpload
                  onClick={() => uploadIn.current.click()}
                  className="text-4xl text-green-600 cursor-pointer"
                />
              </div>
            </div>

            <AppBtn isLoading={isPending} disabled={!isValid || isPending}>
              Create Post
            </AppBtn>
          </form>
        </Card>
      </div>
    </section>
  );
}
