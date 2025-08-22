import { useQuery } from "@tanstack/react-query";
import axios from "axios";
// import { useEffect, useState } from "react";

export default function useFetch(queryKey, endPoint, userData) {

    // const [isScroll, setIsScroll] = useState(false);
    // const [hasMore, setHasMore] = useState(true);
    // const [page, setPage] = useState(1);
    // const finalQueryKey = (queryKey[0] === "all-posts") ? ["all-posts", page] : ["user-posts", page];
    // if (queryKey[0] === "all-posts") {
    //     endPoint += `&page=${page}`
    // }


    /* ______________________________ tanStack library ______________________________ */
    const { data, isError, error, isLoading } = useQuery({
        // onSuccess: () => setHasMore(data.paginationInfo.nextPage > data.paginationInfo.currentPage),
        // queryKey: finalQueryKey,
        queryKey: queryKey,
        queryFn: getPosts,
        select: (data) => data.data,
        enabled: !!userData,
    });

    async function getPosts() {
        return axios.get(`${import.meta.env.VITE_BASE_URL}/${endPoint}`, {
            headers: {
                token: localStorage.getItem("token"),
            },
        });
    }






    // useEffect(() => {
    //     const handleScroll = () => {
    //         const bottom = window.innerHeight + scrollY >= document.body.offsetHeight;
    //         if (bottom && hasMore) {
    //             setIsScroll(true);
    //             setPage(page + 1);
    //         }
    //         console.log(isScroll);
    //     };

    //     window.addEventListener("scroll", handleScroll);
    //     // console.log(isScroll);

    //     return () => {
    //         window.removeEventListener("scroll", handleScroll);
    //     };
    // }, [isScroll, hasMore]);









    return { data, isError, error, isLoading };
}