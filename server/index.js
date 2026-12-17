import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import UserModel from './models/Users.js';
import 'dotenv/config';
import bcrypt from 'bcrypt';
import PostModel from './models/Posts.js';

const app=express();

app.use(cors());
app.use(express.json());
const PORT=process.env.PORT || 3002 || 3004 || 3005;

const conStr="mongodb+srv://admin:admin123@postitapp-cluster.xezkj0z.mongodb.net/PostITApp-Sem1-2627?appName=PostITApp-Cluster";
mongoose.connect(conStr)
        .then(()=>console.log("Database connected.."))
        .catch(err=>console.log(err));

app.listen(PORT,()=>{
    console.log("Server connected at port no "+PORT)
});

app.get("/users",async(req,res)=>{
    try{
        const users=await UserModel.find();
        res.send(users);
    }
    catch(error){
        res.send(error);
    }
})
app.get("/getposts",async(req,res)=>{
    try{
        const postsWithUser=await PostModel.aggregate([
            {
                $lookup:{
                    from:"Users",
                    localField:"email",
                    foreignField:"email",
                    as:"user"
                }
            },
            {
                $sort:{createdAt:-1}
            },
            {
                $project:{"user.password":0,"user.email":0,"user._id":0,"user.__v":0}
            }
        ]);
        //const allposts=await PostModel.find();
        res.send({posts:postsWithUser});
    }
    catch(error){
        res.send(error);
    }
})

app.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await UserModel.findOne({email:email});
        if(user){
            const match=await bcrypt.compare(password,user.password);
            if(match)
                res.send({user:user,message:"success"})
            else
                res.send({message:"Invalid Credentials"})
        }
        else
            res.send({message:"User not found"});
    }
    catch(error){
        res.send(error);
    }
})

app.post("/register",async(req,res)=>{
    try{
        const {email,uname,password,profile}=req.body;
        const user=await UserModel.findOne({email:email});
        if(user){
            res.send({message:"User already exists.."})
        }
        else{
            const hpass=await bcrypt.hash(password,10);
            const newuser=new UserModel({email,password:hpass,uname,profile});
            newuser.save();
            res.send({message:"User Registered"});
        }
    }
    catch(error){
        res.send(error);
    }
})

app.put("/updateProfile",async(req,res)=>{
    try{
        const {email,uname,password,profile}=req.body;
        const user=await UserModel.findOne({email:email});
        if(!user)
            return res.status(404).send({message:"User not found"});
        if(uname) user.uname=uname;
        if(profile!==undefined) user.profile=profile;
        if(password) user.password=await bcrypt.hash(password,10);
        await user.save();
        res.send({user:user,message:"Profile Updated"});
    }
    catch(error){
        res.status(500).send({message:"Unable to update profile"});
    }
})
app.post("/savePost",async(req,res)=>{
    try{
            console.log(req.body);
            const newpost=new PostModel(req.body);
            await newpost.save();
            res.send({post:newpost,message:"Message Posted"});
    }
    catch(error){
        res.send(error);
    }
})
app.put("/updatePost",async(req,res)=>{
    try{
            const {postMsg,_id}=req.body;
            const post=await PostModel.findOne({_id:_id});
            post.postMsg=postMsg;
            await post.save();
            res.send({post:post,message:"Post Updated"});
    }
    catch(error){
        res.send(error);
    }
})
app.delete("/delPost/:pid",async(req,res)=>{
    try{
            const delpost=await PostModel.findOneAndDelete({_id:req.params.pid});
            res.send({post:delpost,message:"Post Deleted"});
    }
    catch(error){
        res.send(error);
    }
})