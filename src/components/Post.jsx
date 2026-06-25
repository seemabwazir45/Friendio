import { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { PostList } from "../store/Post-List-store";

const Post = ({ post }) => {
  const { deletepost } = useContext(PostList);

  return (
    <div className="card" style={{ width: "25rem", margin: "20px" }}>
      <div className="card-body">

        <h5 className="card-title">
          {post.title}

          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            onClick={() => deletepost(post.id)}
            role="button"
          >
            <MdDelete />
          </span>

        </h5>

        <p className="card-text">{post.body}</p>

        {post.tags.map((tag) => (
          <span key={tag} className="badge text-bg-primary m-1">
            {tag}
          </span>
        ))}

        <div className="alert alert-success m-2" role="alert">
           Likes: {post.reactions?.likes ?? post.reactions}  
             ,   Dislikes: {post.reactions?.dislikes ?? 0}
        </div>

      </div>
    </div>
  );
};

export default Post;