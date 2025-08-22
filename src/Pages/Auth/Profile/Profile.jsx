import React, { useEffect } from "react";
import Add from "../../../Components/Posts/Add";
import PostsList from "../../../Components/Posts/PostsList";
import { ProfileCard } from "../../../Components/Profile/ProfileCard";
import { Helmet } from "react-helmet";

export default function Profile() {
  // useEffect(() => {
  //   document.title = "kudo | Profile";
  // }, [])

  return (
    <>
      <Helmet>
        <title>Kudo | Profile</title>
      </Helmet>

      <Add />
      <ProfileCard />
      <PostsList isHome={false} />
    </>
  );
}
