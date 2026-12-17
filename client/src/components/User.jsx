import { useSelector } from "react-redux";
import {Button} from 'reactstrap';
import {FaUserEdit} from 'react-icons/fa';
import Avatar from "./Avatar";

const User=({onEditProfile})=>{
    const userInfo=useSelector((state)=>state.user.user);
    return(
        <div className="card-box user-card text-center">
            <div className="user-card-top"/>
            <div className="user-avatar-wrap">
                <Avatar src={userInfo.profile} name={userInfo.uname} size={110}/>
            </div>
            <h4 className="mt-3 mb-1">{userInfo.uname}</h4>
            <p className="text-muted small mb-3">{userInfo.email}</p>
            <Button className="btn-gradiant w-100" onClick={onEditProfile}>
                <FaUserEdit className="me-2"/>
                EDIT PROFILE
            </Button>
        </div>
    )
}
export default User;