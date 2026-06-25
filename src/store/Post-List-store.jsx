import { createContext, useCallback, useReducer } from "react";

const default_context = {
  postList: [],
  addpost: () => {},
  addintialposts:()=>{},
  deletepost: () => {},
};

export const PostList = createContext(default_context);

const postlistreducer = (currentpost, action) => {
let newpostlist=currentpost;
  if (action.type === "Delete_post") {
    return  newpostlist=currentpost.filter(
      (post) => post.id !== action.payload.postId
    );
  }
    else if (action.type === "Add_intial_post"){
  newpostlist = action.payload.posts;
}
  else if (action.type === "Add_post") {
    return newpostlist=[action.payload, ...currentpost];
  }

  return newpostlist;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postlistreducer, []);

  const addpost = (userid, posttitle, postbody, reactions, tags) => {

    console.log(`${userid}, ${posttitle}, ${postbody}, ${reactions}, ${tags}`);

    dispatchPostList({
      type: "Add_post",
      payload: {
        id: Date.now(),
        title: posttitle,
        body: postbody,
        reactions: reactions,
        user_id: userid,
        tags: tags,
      },
    });
  };
const addintialposts = (posts) => {
  dispatchPostList({
    type: "Add_intial_post",
    payload: { posts },
  });
};
  const deletepost = useCallback((postId) => {

    dispatchPostList({
      type: "Delete_post",
      payload: { postId },
    });

    console.log(`delete button is clicked for ${postId}`);
  },[dispatchPostList ]);

  return (
    <PostList.Provider value={{ postList, addpost, deletepost ,addintialposts }}>
      {children}
    </PostList.Provider>
  );
};

export default PostListProvider;