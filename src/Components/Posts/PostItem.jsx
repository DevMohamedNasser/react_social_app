import { Avatar, Card } from "flowbite-react";
import React from "react";
import { AiFillLike, AiTwotoneLike } from "react-icons/ai";
import { FaComment, FaShare } from "react-icons/fa";
import { Link } from "react-router-dom";
import CommentPost from "./CommentPost";
import AddComment from "./AddComment";

export default function PostItem({ post, showAllComments = false }) {
  const { body, image, user, createdAt, comments, _id } = post;

  return (
    <Card>
      <CommentPost user={{ ...user, createdAt, body }} mediaId={_id} isComment={false} />

      {image && <img className="h-96 object-contain" src={image} alt={body} />}

      {/* Footer */}
      <footer className="flex justify-around items-center">
        {/* <AiFillLike /> */}
        <AiTwotoneLike />

        <div className="flex items-center gap-4">
          <FaComment />
          {comments && comments.length}
        </div>

        <Link to={`/posts/${_id}`}>
          <FaShare />
        </Link>
      </footer>

      {/* Comments */}
      {comments &&
        comments.length > 0 &&
        (showAllComments ? (
          comments.map((comment) => (
            <CommentPost
              key={comment._id}
              mediaId={comment._id}
              isComment={true}
              user={{
                ...comment.commentCreator,
                createdAt: comment.createdAt,
                body: comment.content,
              }}
            />
          ))
        ) : (
          <CommentPost
            user={{
              ...comments[comments.length - 1].commentCreator,
              createdAt: comments[comments.length - 1].createdAt,
              body: comments[comments.length - 1].content,
            }}
            mediaId={comments[comments.length - 1]._id}
            isComment={true}
          />
        ))}

      <AddComment post={_id} />
    </Card>
  );
}
