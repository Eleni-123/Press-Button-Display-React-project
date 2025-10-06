import React from "react";

const Posts = () => {
  const [posts, setPosts] = React.useState([]);

  React.useEffect(() => {
    const fetchPosts = async () => {
      const postsJson = await fetch("http://localhost:5000/");
      const posts = await postsJson.json();
      setPosts(posts);

      return "a";
    };
    const variable = fetchPosts().then((res) =>
      console.log("Posts component mounted", res)
    );
    console.log(variable);
  }, []);

  return <div>{posts.length ? JSON.stringify(posts) : "No data yet"}</div>;
};

export default Posts;
