import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";

const useUserPosts = (email) => {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: ["userPosts", email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts/user/${email}`);
      return res.data;
    },
    enabled: !!email,
  });
};

export default useUserPosts;
