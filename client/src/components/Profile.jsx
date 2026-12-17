import { useRef, useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { Alert, Button, Col, FormGroup, Label, Row, Spinner } from 'reactstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaCamera, FaTimes } from 'react-icons/fa';
import axios from 'axios';
import Avatar from './Avatar';
import { ProfileValidation } from '../validations/ProfileValidation';
import { updateProfile } from '../features/UserSlice';
import { getPosts } from '../features/PostSlice';

// Edit-profile panel. Rendered inside Home (no route change) when "Edit Profile" is clicked.
const Profile = ({ onClose }) => {
    const user = useSelector((state) => state.user.user);
    const dispatch = useDispatch();
    const fileRef = useRef(null);
    const [preview, setPreview] = useState(user.profile || "");
    const [uploading, setUploading] = useState(false);
    const [status, setStatus] = useState({ type: "", text: "" });

    // Pick a file -> preview it -> upload to Cloudinary -> keep the URL in the form
    const handlePicChange = async (e, setFieldValue) => {
        const file = e.target.files[0];
        if (!file) return;
        setStatus({ type: "", text: "" });
        setPreview(URL.createObjectURL(file));
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("upload_preset", "skarahiman");
            const res = await axios.post("https://api.cloudinary.com/v1_1/dh7gjsjrs/image/upload", formData);
            setFieldValue("profile", res.data.secure_url);
            setPreview(res.data.secure_url);
        } catch (error) {
            console.log(error);
            setPreview(user.profile || "");
            setFieldValue("profile", user.profile || "");
            setStatus({ type: "danger", text: "Unable to upload the picture, please try again.." });
        }
        setUploading(false);
    };

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        setStatus({ type: "", text: "" });
        const payload = { email: user.email, uname: values.uname, profile: values.profile };
        if (values.password) payload.password = values.password;
        const result = await dispatch(updateProfile(payload));
        if (updateProfile.fulfilled.match(result)) {
            setStatus({ type: "success", text: "Profile updated successfully" });
            resetForm({ values: { uname: values.uname, profile: values.profile, password: "", cpassword: "" } });
            dispatch(getPosts()); // refresh feed so old posts show new name / picture
        } else {
            setStatus({ type: "danger", text: result.payload || "Unable to update profile" });
        }
        setSubmitting(false);
    };

    return (
        <div className="card-box profile-card mb-4">
            <div className="d-flex justify-content-between align-items-center px-4 pt-3">
                <h5 className="mb-0">Edit Profile</h5>
                <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
            </div>

            <Formik
                initialValues={{ uname: user.uname || "", password: "", cpassword: "", profile: user.profile || "" }}
                validationSchema={ProfileValidation}
                onSubmit={handleSubmit}
            >
                {({ setFieldValue, isSubmitting }) => (
                    <Form>
                        <Row className="g-0">
                            {/* Left: existing picture + update button */}
                            <Col md="4" className="profile-side">
                                <div className="profile-pic-wrap mb-3">
                                    <Avatar key={preview} src={preview} name={user.uname} size={130} />
                                </div>
                                <input type="file" accept="image/*" hidden ref={fileRef}
                                    onChange={(e) => handlePicChange(e, setFieldValue)} />
                                <Button type="button" color="light" size="sm" disabled={uploading}
                                    onClick={() => fileRef.current.click()}>
                                    {uploading ? <Spinner size="sm" /> : <FaCamera className="me-2" />}
                                    {uploading ? "Uploading..." : "Update Profile Pic"}
                                </Button>
                            </Col>

                            {/* Right: fields */}
                            <Col md="8" className="profile-form">
                                {status.text && <Alert color={status.type} className="py-2">{status.text}</Alert>}

                                <FormGroup>
                                    <Label for="email">Email</Label>
                                    <input id="email" type="email" className="form-control" value={user.email} disabled readOnly />
                                </FormGroup>

                                <FormGroup>
                                    <Label for="uname">Username</Label>
                                    <Field id="uname" name="uname" type="text" className="form-control" placeholder="Enter your name" />
                                    <ErrorMessage name="uname" component="p" style={{ color: 'red' }} />
                                </FormGroup>

                                <FormGroup>
                                    <Label for="password">Password</Label>
                                    <Field id="password" name="password" type="password" className="form-control"
                                        placeholder="Leave blank to keep current password" autoComplete="new-password" />
                                    <ErrorMessage name="password" component="p" style={{ color: 'red' }} />
                                </FormGroup>

                                <FormGroup>
                                    <Label for="cpassword">Confirm Password</Label>
                                    <Field id="cpassword" name="cpassword" type="password" className="form-control"
                                        placeholder="Confirm new password" autoComplete="new-password" />
                                    <ErrorMessage name="cpassword" component="p" style={{ color: 'red' }} />
                                </FormGroup>

                                <div className="d-flex gap-2">
                                    <Button type="submit" className="btn-gradient" disabled={isSubmitting || uploading}>
                                        {isSubmitting ? <Spinner size="sm" /> : "UPDATE"}
                                    </Button>
                                    <Button type="button" color="secondary" outline onClick={onClose}>
                                        <FaTimes className="me-1" /> Close
                                    </Button>
                                </div>
                            </Col>
                        </Row>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default Profile;
