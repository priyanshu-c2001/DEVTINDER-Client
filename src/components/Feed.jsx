import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../utils/constants";
import { addFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";
import { useEffect } from "react";
import axios from "axios";

const Feed = () => {
  const feed = useSelector((store) => store.feed);

  const dispatch = useDispatch();

  const getFeed = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/feed`, {
        withCredentials: true,
      });      
      dispatch(addFeed(res?.data?.feedUsers));
    }
    catch (err) {
      console.error(err);
    }
  }

  useEffect(()=>{
    getFeed();
  }, []);

  if(!feed) return;

  if(feed.length===0){
    return <h1>No Users Found!!</h1>
  }

  return (
    <div className="flex justify-center items-center mt-7 mb-14">
      <UserCard user={feed[0]} />
    </div>
  )
}

export default Feed;
