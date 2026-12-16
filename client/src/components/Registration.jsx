import { Formik, Form, Field, ErrorMessage } from 'formik';
import {Button, Col, Container, FormGroup,Label,Row, Alert} from 'reactstrap';
 
import { RegistrationValidation } from '../validations/RegistrationValidation';
import regImg from '../assets/register.jpg';
import { useSelector,useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { register,resetStatus } from '../features/UserSlice';
import { useState } from 'react';
import axios from 'axios';
 
const Registration = () => {
    const {isLoading,isError,message}=useSelector((state)=>state.user);
    const dispatch=useDispatch();
    const navigate=useNavigate();
    let [imageSelected,setImageSelected]=useState("");
    let [profilePicURL,setProfilePicURL]=useState("");

    const handleRegister=async(values,{resetForm})=>{
        dispatch(resetStatus());
        const result=await dispatch(register(values));
        if(register.fulfilled.match(result)){
            resetForm();
            navigate("/",{replace:true});
        }
    }
 
    const ProfileUpload=()=>{
        return(
            <input type="file" name="profile" accept="image/" className='form-control' onChange={(e)=>setImageSelected(e.target.files[0])}/>
        )
    }
    const handleUpload=async(setFieldValue)=>{
        try{
            const formData=new FormData();
            formData.append("file",imageSelected);
            formData.append("upload_preset","skarahiman");
            const res=await axios.post("https://api.cloudinary.com/v1_1/dh7gjsjrs/image/upload",formData);
            console.log(res.data);
            setProfilePicURL(res.data.secure_url);
            setFieldValue("profile",res.data.secure_url);
        }
        catch(error){
            console.log(error)
        }
    }
    return (
        <div className='registration-page'>
 
            <Container>
 
                <Row className='justify-content-center align-items-center min-vh-100'>
 
                    <Col xs='12' sm='10' md='6' lg='4'>
 
                        <div className='registration-box'>
 
                            <h2 className='text-center mb-2'>
                                Registration:
                            </h2>
 
                            <Formik
                                initialValues={{ uname:'',email:'',password:'',profile:'',cpassword:''}}
                                validationSchema={RegistrationValidation}
                                onSubmit={handleRegister}
                            >
                                {({setFieldValue})=>(
                                <Form>
                                {isError && (<Alert color="danger">{message}</Alert>)}
                                    <FormGroup>
                                        <Label for="uname"> Name</Label>
                                        <Field name="uname" type="text" placeholder="Enter your name" className="form-control" />
                                        <ErrorMessage name="uname" component="p" style={{ color: 'red' }}/>
 
                                    </FormGroup>
 
                                    <FormGroup>
                                        <Label for="email">Email </Label>
                                        <Field name="email" type="email" placeholder="Enter your email" className="form-control"/>
                                        <ErrorMessage name="email" component="p" style={{ color: 'red' }}/>
                                    </FormGroup>
 
                                    <FormGroup>
                                        <Label for="password"> Password</Label>
                                        <Field  name="password" type="password" placeholder="Enter your password"  className="form-control"/>
                                        <ErrorMessage name="password" component="p" style={{ color: 'red' }}/>
 
                                    </FormGroup>
                                    <FormGroup>
                                        <Label for="cpassword">Confirm Password</Label>
                                        <Field name="cpassword" type="password" placeholder="Confirm your password" className="form-control"/>
                                        <ErrorMessage name="cpassword" component="p" style={{ color: 'red' }} />
                                    </FormGroup>

                                    <FormGroup>
                                        <Label for="profile">Profile Picture URL</Label>
                                        <Field name="profile" component={ProfileUpload} setImageSelected={imageSelected}/>
                                        {imageSelected&&(<img src={URL.createObjectURL(imageSelected)} width="50px" height="50px"/>)}
                                        <Button onClick={()=>handleUpload(setFieldValue)}>UPLOAD</Button>
                                    </FormGroup>
 
                                    <Button color='warning' type='submit' className='w-100'> REGISTER</Button>
 
                                </Form>)}
                            </Formik>
                        </div>
                    </Col>
 
                    <Col xs='12' md='6' lg='5'>
                       <img src={regImg} alt="Registration" className="img-fluid"/>
                    </Col>
 
                </Row>
 
            </Container>
 
        </div>
    );
};
 
export default Registration;
 