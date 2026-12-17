import {Col, Container,  Row} from 'reactstrap';
import { useEffect, useState } from 'react';
import { useSelector,useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import Header from './Header';
import User from './User';
import SharePost from './SharePost';
import Posts from './Posts';
import ActiveUsers from './ActiveUsers';
import Footer from './Footer';
import Profile from './Profile';

const Home=()=>{
    const email=useSelector((state)=>state.user.user.email);
    const navigate=useNavigate();
    const [showProfile,setShowProfile]=useState(false);

    useEffect(()=>{
        if(!email)
            navigate("/");
    },[email,navigate])

    return(
        <>
            <div className='app-shell'>
                <Header onHome={()=>setShowProfile(false)} onProfile={()=>setShowProfile(true)}/>
                <Container fluid className='dashboard-body home-container'>
                    <Row className='g-4'>
                        <Col className='sidebar-left' lg='3' md='4'>
                            <User onEditProfile={()=>setShowProfile(true)}/>
                        </Col>
                        <Col lg='6' md='8'>
                            <div className='feed-section'>
                                {showProfile&&<Profile onClose={()=>setShowProfile(false)}/>}
                                <SharePost/>
                                <Posts/>
                            </div>
                        </Col>
                        <Col lg='3' className='sidebar-right d-none d-lg-block'>
                            <ActiveUsers/>
                        </Col>
                    </Row>
                </Container>
                <Footer/>
            </div>
        </>
    )
}
export default Home;