import { Avatar, Dropdown, DropdownItem, FileInput, Textarea } from "flowbite-react";
import React, { useContext, useRef, useState } from "react";
import FormateDate from "../../lib/FormateDate";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { AuthContext } from "../Context/AuthContext";
import AppBtn from "../Shared/AppBtn";
import { useForm } from "react-hook-form";
import { SlCloudUpload } from "react-icons/sl";

export default function CommentPost({ user, isComment = false, mediaId }) {
  const [isEditing, setIsEditing] = useState(false);
  const { register, handleSubmit } = useForm();
  const uploadIn = useRef();

  const { name, photo, createdAt, body, _id } = user;
  const queryClient = useQueryClient();
  const { userData } = useContext(AuthContext);

  const { mutate: handleDeletePost } = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      toast.success("Post deleted successfully", {
        theme: "colored",
      });
      queryClient.invalidateQueries(["user-posts"]);
      queryClient.invalidateQueries(["all-posts"]);
    },
    onError: () => {
      toast.error("Post deletion failed", {
        theme: "colored",
      });
    },
  });

  async function deletePost() {
    const endPoint = isComment ? "comments" : "posts";

    return await axios.delete(
      `${import.meta.env.VITE_BASE_URL}/${endPoint}/${mediaId}`,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  const { mutate: handleUpdate } = useMutation({
    mutationFn: updateCommentOrPost,
    onSuccess: () => {
      setIsEditing(false);
      toast.success("Success!", {
        theme: "colored",
      });
      queryClient.invalidateQueries(["user-posts"]);
      queryClient.invalidateQueries(["all-posts"]);
    },
    onError: () => {
      toast.error("Something went wrong! Plz try again.", {
        theme: "colored",
      });
    },
  });

  async function updateCommentOrPost(data) {
    console.log(data);
    const endPoint = isComment ? "comments" : "posts";
    if (!isComment) {
      var formData = new FormData();
      formData.append("body", data.content);
      console.log(formData);

      if (uploadIn.current.files[0]) {
        formData.append('image', uploadIn.current.files[0]);
      }
    }

    return await axios.put(
      `${import.meta.env.VITE_BASE_URL}/${endPoint}/${mediaId}`,
      isComment ? data : formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
  }

  return (
    <div
      className={isComment ? "border border-gray-500 p-2 rounded-sm mb-2" : ""}
    >
      {/* Header */}
      <header className="flex items-center justify-between">
        <div className="flex items-center justify-between">
          <Avatar
            className="me-2 md:me-4"
            alt={name}
            img={
              photo.includes("undefined")
                ? `${import.meta.env.VITE_BASE_URL}/uploads/default-profile.png`
                : photo
            }
            rounded
          />
          <div className="">
            <h2 className=" text-lg font-bold tracking-tight text-gray-900 dark:text-white">
              {name}
            </h2>
            <span>{FormateDate(createdAt)}</span>
          </div>
        </div>
        {userData?._id === _id && (
          <Dropdown inline label="">
            <DropdownItem onClick={() => setIsEditing(true)}>Edit</DropdownItem>
            <DropdownItem onClick={handleDeletePost}>Delete</DropdownItem>
          </Dropdown>
        )}
      </header>

      {isEditing ? (
        <form onSubmit={handleSubmit(handleUpdate)}>
          <div className="flex gap-4 items-center">
            <Textarea defaultValue={body} {...register("content")} />
          
          {!isComment && (
            <>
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
            </>
          )}
          </div>

          <div className="flex gap-3 mt-1">
            <AppBtn type="submit" color="green">
              Update
            </AppBtn>
            <AppBtn
              type="reset"
              color="red"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </AppBtn>
          </div>

        </form>
      ) : (
        <h2
          className={`text-lg font-bold tracking-tight text-gray-900 dark:text-white ${
            isComment ? "ps-16" : ""
          }`}
        >
          {body}
        </h2>
      )}
    </div>
  );
}
