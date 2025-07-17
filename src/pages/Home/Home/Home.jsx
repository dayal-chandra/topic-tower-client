import React from "react";
import Banner from "../Banner/Banner";
import TagSection from "../TagSection/TagSection";
import Announcement from "../Announcement/Announcement";
import AllPosts from "../AllPosts/AllPosts";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <TagSection></TagSection>
      <Announcement></Announcement>
      <AllPosts></AllPosts>
    </div>
  );
};

export default Home;
