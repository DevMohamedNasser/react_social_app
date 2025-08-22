// import React, { useEffect } from "react";
import PostsList from "../../Components/Posts/PostsList";
import Add from "../../Components/Posts/Add";
import { Helmet } from "react-helmet";

export default function Posts() {
  // useEffect(() => {
  //   document.title = 'Kudo | Posts';
  // }, []);

  return (
    <>
      <Helmet>
        <title>Kudo | Posts</title>
        <meta name="description" content="Social app used to facilitate communication. ay habd" />
    {/* <meta name="keywords" content="iphone, samsung" /> */}
      </Helmet>

      <Add />
      <PostsList />
    </>
  );
}
