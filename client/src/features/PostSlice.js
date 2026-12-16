import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || "https://postitapp-fall2026-server.onrender.com"; //docker //API added from render link-server


export const savePost=createAsyncThunk("post/savePost",async(pdata,{rejectWithValue})=>{
    try{
        const response=await axios.post(`${API}/savePost`,pdata);
            return response.data.message;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to share the post");
    }
});
export const updatePost=createAsyncThunk("post/updatePost",async(pdata,{rejectWithValue})=>{
    try{
        const response=await axios.put(`${API}/updatePost`,pdata);
            return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to update the post");
    }
});
export const getPosts=createAsyncThunk("post/getPosts",async(_,{rejectWithValue})=>{
    try{
        const response=await axios.get(`${API}/getposts`);
            return response.data.posts;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to load the posts");
    }
});
export const delPost=createAsyncThunk("post/delPost",async(pid,{rejectWithValue})=>{
    try{
        const response=await axios.delete(`${API}/delPost/${pid}`);
            return response.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data?.message||"Unable to delete the post");
    }
});
const initialState={
    posts:[],
    isLoading:false,
    isSucess:false,
    isError:false,
    isSaving:false,
    message:""
}
export const PostSlice=createSlice({
    name:"post",
    initialState,
    reducers:{
        resetPostStatus:(state)=>{
            //state.posts=[];
            state.isLoading=false;
            state.isSucess=false;
            state.isError=false;
            state.isSaving=false;
            state.message="";
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(savePost.pending,(state)=>{
            state.isSaving=true;
        })
        .addCase(savePost.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.message=action.payload;
            state.isSucess=true;
        })
        .addCase(savePost.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload;
        })
        .addCase(updatePost.pending,(state)=>{
            state.isSaving=true;
        })
        .addCase(updatePost.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.message=action.payload.message;
            state.isSucess=true;
            const post=state.posts.find((p)=>p._id===action.payload.post._id);
            if(post) post.postMsg=action.payload.post.postMsg;
        })
        .addCase(updatePost.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload.message;
        })
        .addCase(delPost.pending,(state)=>{
            state.isSaving=true;
        })
        .addCase(delPost.fulfilled,(state,action)=>{
            state.isSaving=false;
            state.message=action.payload.message;
            state.isSucess=true;
            state.posts=state.posts.filter((p)=>p._id !== action.payload.post._id);
        })
        .addCase(delPost.rejected,(state,action)=>{
            state.isSaving=false;
            state.isError=true;
            state.message=action.payload.message;
        })
        .addCase(getPosts.pending,(state)=>{
            state.isLoading=true;
        })
        .addCase(getPosts.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.posts=action.payload;
            state.isSucess=true;
        })
        .addCase(getPosts.rejected,(state,action)=>{
            state.isLoading=false;
            state.isError=true;
            state.message=action.payload;
        })
    }
});
export const {resetPostStatus}=PostSlice.actions;
export default PostSlice.reducer;
