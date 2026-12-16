import { useEffect } from "react";
import { getPosts, updatePost,delPost } from "../features/PostSlice";
import { useSelector, useDispatch } from "react-redux";
import { Alert, Col, DropdownItem, DropdownMenu, DropdownToggle, Row, Spinner, UncontrolledDropdown } from "reactstrap";
import Avatar from "./Avatar";
import moment from 'moment';
import { FaPen, FaTrashAlt, FaEllipsisH } from "react-icons/fa";
import React, { useState } from 'react';
import {
    Button,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Input,
    Label,
    Form,
    FormGroup,
} from 'reactstrap';

const Posts = () => {
    const { posts, isLoading, isSaving, isError, message } = useSelector((state) => state.post);
    const email = useSelector((state) => state.user.user.email);
    const dispatch = useDispatch();
    const [modal, setModal] = useState(false);
    const [unmountOnClose, setUnmountOnClose] = useState(true);
    let [postMsg, setPostMsg] = useState("");
    let [post_id, setPostID] = useState("");

    const toggle = (msg, id) => {
        setPostID(id);
        setPostMsg(msg);
        setModal(!modal)
    };

    useEffect(() => {
        dispatch(getPosts());
    }, [dispatch]);

    if (isLoading && posts.length == 0) {
        return (
            <div className="text-center text-white py-5">
                <Spinner />
                <div className="mt-2">Loading Posts...</div>
            </div>
        )
    }

    const handleUpdate = () => {
        const pdata = { postMsg: postMsg, _id: post_id }
        dispatch(updatePost(pdata));
    }
    const handleDelete=(pid)=>{
        if(window.confirm("Are you sure to delete this post ?")==true)
            dispatch(delPost(pid))
    }
    return (
        <div className="post-list">
            {isError && message && <Alert color="danger">{message}</Alert>}
            {posts.length == 0 && (
                <div className="card-box p-4 text-center text-muted">
                    No posts yet. Be the first to share something...
                </div>
            )}
            {
                posts.map((post) => {
                    return (
                        <article className="post-card">
                            <div className="post-head">
                                <Avatar src={post.user[0].profile} name={post.user[0].uname} size={44} />
                                <div>
                                    <div className="post-author">
                                        {post.user[0].uname}
                                        { email == post.email && <span className="badge-you ms-2">You</span>}
                                    </div>
                                    <div className="post-meta">
                                        <span title={new Date(post.createdAt).toLocaleString()}>
                                            {moment(post.createdAt).fromNow()}
                                        </span>
                                    </div>
                                </div>
                                {
                                    email == post.email ?
                                        (
                                            <UncontrolledDropdown className="ms-auto">
                                                <DropdownToggle className="post-menu-btn" title="Post Options">
                                                    <FaEllipsisH />
                                                </DropdownToggle>
                                                <DropdownMenu end className="post-menu">
                                                    <DropdownItem onClick={() => toggle(post.postMsg, post._id)}>
                                                        <FaPen /> Edit Post
                                                    </DropdownItem>
                                                    <DropdownItem className="text-danger" onClick={()=>handleDelete(post._id)}>
                                                        <FaTrashAlt /> Delete Post
                                                    </DropdownItem>
                                                </DropdownMenu>
                                            </UncontrolledDropdown>

                                        ) : null
                                }
                            </div>
                            <p className="post-msg mb-0">{post.postMsg}</p>
                            {
                                post.lat && post.lng ? (
                                    <iframe src={`https://maps.google.com/maps?q=${post.lat},${post.lng}&h1=es;&output=embed`} width="auto" height="auto" />
                                ) : null
                            }

                        </article>
                    )
                })
            }

            <Modal isOpen={modal} toggle={toggle} unmountOnClose={unmountOnClose}>
                <ModalHeader toggle={toggle}>Update Message</ModalHeader>
                <ModalBody>
                    <Input
                        type="textarea"
                        placeholder="Write something"
                        rows={5}
                        value={postMsg}
                        onChange={(e) => setPostMsg(e.target.value)}
                    />
                </ModalBody>
                <ModalFooter>
                    <Button color="primary" onClick={() => {
                        postMsg ? (toggle(), handleUpdate()) : alert("Enter Message..")
                    }}>
                        UPDATE
                    </Button>{' '}
                    <Button color="secondary" onClick={toggle}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Modal>
        </div>
    )
}
export default Posts;