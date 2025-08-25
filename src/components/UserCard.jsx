import axios from 'axios';
import { BASE_URL } from "../utils/constants";
import {useDispatch} from 'react-redux';
import { removeFeed } from '../utils/feedSlice';
import { useEffect } from 'react';

const UserCard = ({user}) => {
    const {_id, photoUrl, firstName, lastName, about, age, gender}=user;
    
    const dispatch=useDispatch();

    const sendRequest=async(status, userId)=>{
        try{
            await axios.post(`${BASE_URL}/request/send/${status}/${userId}`, {}, {
                withCredentials: true,
            });
            dispatch(removeFeed(userId));
        }
        catch(err){
            console.error(err);
        }
    }

    return (
        <div>
            <div className="card bg-base-300 w-96 shadow-xl pt-9">
                <figure>
                    <img
                        src={photoUrl}
                        alt="userPhoto" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{firstName + " " + lastName}</h2>
                    {age && gender && <p>{age + ", " + gender}</p>}
                    <p>{about}</p>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary" onClick={()=>{
                            sendRequest('ignore', _id);
                        }}>Ignore</button>
                        <button className="btn btn-secondary" onClick={()=>{
                            sendRequest('interested', _id);
                        }}>Intrested</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserCard;
