import "bootstrap/dist/css/bootstrap.min.css";
import { useRef, useContext } from "react";
import { PostList } from "../store/Post-List-store";

const CreatePost = () => {
  const { addpost } = useContext(PostList);

  const useridelement = useRef();
  const posttitleelement = useRef();
  const postbodyelement = useRef();
  const reactionselement = useRef();
  const tagselement = useRef();

  const handlesubmit = (event) => {
    event.preventDefault();
    console.log("submitted");

    const userid = useridelement.current.value;
    const posttitle = posttitleelement.current.value;
    const postbody = postbodyelement.current.value;
    const reactions = reactionselement.current.value;
    const tags = tagselement.current.value.split(",").map((tag) => tag.trim());


    useridelement.current.value="";
    posttitleelement.current.value="";
    postbodyelement.current.value="";
    reactionselement.current.value="";
    tagselement.current.value="";
    addpost(userid, posttitle, postbody, reactions, tags);
  };

  return (
    <div className="container mt-4 w-75">
      <form onSubmit={handlesubmit}>
        {/* USER ID */}
        <div className="mb-3">
          <label htmlFor="user_id" className="form-label fw-bold">
            Enter User ID
          </label>
          <input
            type="text"
            ref={useridelement}
            className="form-control"
            id="user_id"
            placeholder="Enter your user id"
          />
        </div>

        {/* TITLE */}
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Post Title
          </label>
          <input
            type="text"
            ref={posttitleelement}
            className="form-control"
            id="title"
            placeholder="How are you feeling today?"
          />
        </div>

        {/* BODY */}
        <div className="mb-3">
          <label htmlFor="body" className="form-label">
            Post Description
          </label>
          <textarea
            ref={postbodyelement}
            className="form-control"
            id="body"
            rows="3"
            placeholder="Write something..."
          ></textarea>
        </div>

        {/* REACTIONS */}
        <div className="mb-3">
          <label htmlFor="reactions" className="form-label">
            Reactions
          </label>
          <input
            ref={reactionselement}
            type="number"
            className="form-control"
            id="reactions"
            placeholder="Enter reaction count"
          />
        </div>

        {/* TAGS */}
        <div className="mb-3">
          <label htmlFor="tags" className="form-label">
            Tags
          </label>
          <input
            type="text"
            className="form-control"
            id="tags"
            ref={tagselement}
            placeholder="example: eid, festival"
          />
          <div className="form-text">Separate tags with comma (,)</div>
        </div>

        <button type="submit" className="btn btn-primary">
          Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;