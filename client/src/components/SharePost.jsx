import { useState } from "react";
import { Alert, Button, Input, Spinner } from "reactstrap";
import Avatar from "./Avatar";
import { useSelector,useDispatch } from "react-redux";
import { FaMapMarkerAlt } from "react-icons/fa";
import { resetPostStatus,savePost } from "../features/PostSlice";
import { getPosts } from "../features/PostSlice";

const SharePost=()=>{
    let [error,setError]=useState("");
    let [postMsg,setPostMsg]=useState("");
    let [location,setLocation]=useState(null);
    let [locLoading,setLocLoading]=useState(false);
    let user=useSelector((state)=>state.user.user);
    let dispath=useDispatch();

    const handleLocation=()=>{
        setError("");
        if(!navigator.geolocation){
            setError("Location is not supported by your browser");
            return;
        }
        setLocLoading(true);
        navigator.geolocation.getCurrentPosition((position)=>{
            setLocation({lat:position.coords.latitude,lng:position.coords.longitude});
            setLocLoading(false);
        },
        ()=>{
            setError("Unable to get Location, Please allow location access");
            setLocation({lat:23.580395942002625,lng:58.43286636759768});
            setLocLoading(false);
        },
        {
            timeout:10000,enableHighAccuracy:true
        }
        )
    }
    const handlePost=async()=>{
        setError("");
        if(!postMsg.trim()){
            setError("Enter Message..");
            return;
        }
        else{
            dispath(resetPostStatus());
            const pdata={postMsg:postMsg,email:user.email,lat:location?.lat??null,lng:location?.lng??null};
            const result=await dispath(savePost(pdata));
            if(savePost.fulfilled.match(result)){
                setPostMsg("");
                setLocation(null);
                dispath(getPosts());
            }
            else{
                setError(result.payload||"Unable to share your post..")
            }
        }
    }
    return(
        <div className="card-box share-card">
            <div className="share-banner">
                    <h3 className="share-banner-title">Share. Connect.</h3>
            </div> 
            <div className="p-3">
                {error&&<Alert color="danger" className="py-2">{error}</Alert>}
            </div>
            <div className="composer-row">
                <Avatar src={user.profile} name={user.uname} size={44}/>
                <Input type="textarea" rows={postMsg?3:1} 
                    maxLength="500" placeholder="Whats on your mind.." 
                    className="share-input"
                    value={postMsg} onChange={(e)=>setPostMsg(e.target.value)}/>
            </div>
            <div className="composer-actions">
                <button type="button"
                    className={`ghost-btn ${location?"loc-on":""}`}
                    onClick={handleLocation}
                    disabled={locLoading}>
                    {locLoading?<Spinner size="sm"/>:<FaMapMarkerAlt className="loc-icon"/>} 
                    {location?"Location Added":"Live Location"}
                </button>
                <Button className="btn-gradient" onClick={handlePost}>POST</Button>
            </div>
       </div>
    )
}
export default SharePost;