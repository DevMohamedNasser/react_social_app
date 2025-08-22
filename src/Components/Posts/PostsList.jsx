import React, { useContext } from "react";
import PostItem from "./PostItem";
import { AuthContext } from "../Context/AuthContext";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppBtn from "../Shared/AppBtn";
import useFetch from "../../Hooks/useFetch";
import Skeleton from "react-loading-skeleton";


export default function PostsList({ isHome = true }) {
  const { userData } = useContext(AuthContext);

  // const [posts, setPosts] = useState(null);
  // const [isLoading, setIsLoading] = useState(false);
  // const [error, setError] = useState(null);
  // const [isScroll, setIsScroll] = useState(false);
  // const [hasMore, setHasMore] = useState(true);
  // const [page, setPage] = useState(1);
  // console.log(userData)
  // console.log(import.meta.env.VITE_BASE_URL);
  // async function getPosts() {
  //   setIsLoading(true);
  //   try {
  //     const {
  //       data: { posts }, data
  //     } = await axios.get(
  //       isHome
  //         ? `${import.meta.env.VITE_BASE_URL}/posts?sort=-createdAt&page=${page}`
  //         : `${import.meta.env.VITE_BASE_URL}/users/${
  //             userData?._id
  //           }/posts?limit=40`,
  //       {
  //         headers: {
  //           token: localStorage.getItem("token"),
  //         },
  //       }
  //     );

  //     // console.log(data);
  //     setPosts(posts);
  //     setError(null);
  //     setHasMore(data.paginationInfo.nextPage > data.paginationInfo.currentPage);
  //   } catch (error) {
  //     console.log(error);
  //     setError(error.response.data.error);
  //     setPosts(null);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // }
  // useEffect(() => {
  //   if (userData) getPosts();
  // }, [userData, page]);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const bottom = window.innerHeight + scrollY >= document.body.offsetHeight;
  //     if (bottom && hasMore) {
  //       setIsScroll(true);
  //       setPage(page + 1);
  //     }
  //     console.log(isScroll);
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   // console.log(isScroll);

  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, [isScroll, hasMore]);



  const queryKey = isHome ? ["all-posts"] : ["user-posts"];
  const apiUrl = isHome
      ? `posts?limit=40&sort=-createdAt`
      : `users/${
          userData?._id
        }/posts?limit=40`;
  const {data, isError, error, isLoading} = useFetch(queryKey, apiUrl, userData )

  /* ______________________________ tanStack library ______________________________ */
  // const {data, isLoading, isError, error, refetch} = useQuery({
  //   queryKey: isHome ? ["all-posts"] : ["user-posts"],
  //   queryFn: getPosts,

  //   /* Configurations from dev tools tanStack */
  //   // staleTime: 5 * 1000, /*  wait 5sec till data from api be stale(stale means data is not up to date that is stored in cache) الوقت اللى الداتا فيه بتكون فريش */
  //   // gcTime: 3000,  /* garbage collector default around 5m. الداتا تفضل متخزنه ف الكاش لمده قد ايه وانت بعيد عن الصفحه */
  //   // refetchOnMount: true, /* default value */
  //   // refetchOnWindowFocus: true, /* default value true. يعنى لما تتنقل بين التابات او البرامج وترجع تانى للسايت يحصل فيتش جديد */
  //   // refetchOnReconnect: true, /* لو ال نت فصل ورجع يحصل اعمل فيتش */
  //   // refetchIntervalInBackground: true, /* Make fetch in back ground. default value */
  //   // refetchInterval: 2000, /* Make data up to date each 2sec, 2s fetch then 2s stale etc. but 2s is a headache in server we made it less time for bank acc or price golds etc */

  //   // retry: 3, /* if request is field it has another 2 times to retry until success */
  //   // retry: Infinity,

  //   // enabled: false /* default true. false means I will make btn & use property refetch in the btn by click it will refetch. another related code by btn in return part */

  //   select: (data) => data.data, /* Needs callback function. It destructs posts from data by typing data it means data.data */

  //   enabled: !!userData, /* بقوله ما تعملش ريكوست الا لما يكون معاك المتغير يوزر داتا اما يجيلك م الكونتكست. To not make u error in didMount as userData takes time to be here */

  // });
  // // console.log({data, isLoading, isError, error})

  // async function getPosts() {
  //   const apiUrl = isHome
  //     ? `${import.meta.env.VITE_BASE_URL}/posts?limit=40&sort=-createdAt`
  //     : `${import.meta.env.VITE_BASE_URL}/users/${
  //         userData?._id
  //       }/posts?limit=40`;

  //   return await axios.get(apiUrl,
  //     {
  //       headers: {
  //         token: localStorage.getItem("token"),
  //       },
  //     }
  //   );
  // }

  return (
    <section className="py-12">
      <div className="container lg:max-w-3xl mx-auto">
        {/* From enabled and refetch */}
        {/* <AppBtn onClick={refetch}>Fetch API</AppBtn> */}

        <div className="flex flex-col gap-6">
          {isLoading && <Skeleton className="h-56 mb-4" count={5} highlightColor='#111827' baseColor="#1F2937" />}
          {isError && (
            <div className="text-center text-4xl text-red-500">{error.message}</div>
          )}

          {data &&
            data.posts.map((post) => <PostItem key={post._id} post={post} />)}


          {isLoading && (
            <Skeleton
              className="h-56 mb-4"
              count={5}
              highlightColor="#111827"
              baseColor="#1F2937"
            />
          )}

          {/* {error && (
            <div className="text-center text-4xl text-red-500">{error}</div>
          )}

          {posts &&
            posts.map((post) => <PostItem key={post._id} post={post} />)} */}
        </div>
      </div>
    </section>
  );
}
