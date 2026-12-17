import {NavLink, useNavigate} from 'react-router-dom';
import { FaHome,FaUser, FaSignOutAlt   } from "react-icons/fa";
import {useDispatch} from 'react-redux';
import { resetStatus } from '../features/UserSlice';

const Header=({onHome,onProfile})=>{
    const navigate=useNavigate();
    const dispatch=useDispatch();
    const handleLogout=()=>{
        dispatch(resetStatus());
        navigate("/",{replace:true});
    }
    return(
        <>
            <header className="app-header">
                <div className="brand" onClick={()=>navigate("/home")}>
                    <span className='brand-main'>
                        Post<span className='brand-accent'>IT</span>
                    </span>
                    <span className='brand-sub'>Share . Connect</span>
                </div>
                <nav className='header-nav'>
                    <NavLink to="/home" className="nav-icon" title="Home" onClick={onHome}>
                        <FaHome />
                    </NavLink>
                    <button className="nav-icon" title="Profile" onClick={onProfile}>
                        <FaUser />
                    </button>
                    <button className='nav-icon' title="Logout" onClick={handleLogout}>
                        <FaSignOutAlt />
                    </button>
                </nav>
            </header>
        </>
    )
}
export default Header;