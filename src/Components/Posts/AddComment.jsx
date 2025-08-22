import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Button, Textarea } from "flowbite-react";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import AppBtn from './../Shared/AppBtn';

export default function AddComment({ post }) {
  const { register, handleSubmit, reset, formState: {isValid} } = useForm({mode: 'onChange'});
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: addComment,
    onSuccess: (data) => {
      reset(),
        toast.success(data.data.message, {
          theme: "colored",
        });
      queryClient.invalidateQueries(["details-posts", post]);
    },
    onError: () => {
      toast.error(`Comment creation failed.`);
    },
  });

  async function addComment(data) {
    // console.log( {...data, post} );
    const commentData = { content: data.body, post };

    return await axios.post(
      `${import.meta.env.VITE_BASE_URL}/comments`,
      commentData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  return (
    <form onSubmit={handleSubmit(mutate)} className="flex flex-col gap-4">
      <Textarea
        {...register("body")}
        id="comment"
        placeholder="Leave a comment..."
          required
        rows={4}
      />

      <AppBtn isLoading={isPending} disabled={!isValid || isPending} >Create comment</AppBtn>
    </form>
  );
}
