import { useParams } from "react-router-dom";
import PostItem from "../../Components/Posts/PostItem";
import useFetch from "../../Hooks/useFetch";
import { useContext } from "react";
import { AuthContext } from "../../Components/Context/AuthContext";
import Skeleton from "react-loading-skeleton";

export default function PostDetails() {
  const { id } = useParams();
  const { userData } = useContext(AuthContext);

  // const [post, setPost] = useState(null);
  // async function getPost() {
  //   try {
  //     const {
  //       data: { post },
  //     } = await axios.get(`${import.meta.env.VITE_BASE_URL}/posts/${id}`, {
  //       headers: {
  //         token: localStorage.getItem("token"),
  //       },
  //     });

  //     // console.log(data);
  //     setPost(post);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }
  // useEffect(() => {
  //   getPost();
  // }, []);

  const { data, isError, error, isLoading } = useFetch(
    ["details-posts", id],
    `posts/${id}`,
    userData
  );

  return (
    <section className="py-12">
      <div className="container lg:max-w-3xl mx-auto">
        <div className="flex flex-col gap-6">
          {/* { post && <PostItem  post={post} /> } */}

          {/* {isLoading && <div className="text-center text-4xl">Loading...</div>} */}
          {isLoading && <Skeleton className="h-96 mb-4" highlightColor='#111827' baseColor="#1F2937" />}
          {isError && (
            <div className="text-center text-4xl text-red-500">{error}</div>
          )}
          {data ? (
            <PostItem post={data.post} showAllComments={true} />
          ) : (
            <p>Loading post...</p>
          )}
        </div>
      </div>
    </section>
  );
}
