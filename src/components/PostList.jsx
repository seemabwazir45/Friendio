import { PostList as PostList_data } from "../store/Post-List-store";
import { useContext , useEffect, useState } from "react";
import Post from "./Post";
import "bootstrap/dist/css/bootstrap.min.css";
import WelcomeMassage from "./WelcomeMassage";

import LoadingSpinner from "./LoadingSpinner";
const Postlist = () => {
  const { postList , addintialposts} = useContext(PostList_data);
 const [fatching , setfatching]= useState(false)



 useEffect(()=>{
  setfatching(true);

const controller= new AbortController();
const signal = controller.signal;


console.log(" fatching started");

fetch('https://dummyjson.com/posts',{signal})
.then(res => res.json())
.then(data=>{addintialposts(data.posts);  

  
setfatching(false);

console.log("fatching ended");

});

return ()=>{
console.log("clean up fatching ");
controller.abort();

}

;}   ,   []);

  console.log(postList);

  const handleongetpostsclick=()=>{



console.log("clicked on Get posts data");

  }

  return (


    <div className="ms-5">


{    fatching && <LoadingSpinner/>}

    {!fatching && postList.length==0 && <WelcomeMassage ongetpostsclicked={handleongetpostsclick} />}

      {!fatching && postList.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
};

export default Postlist;