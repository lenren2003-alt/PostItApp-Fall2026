import { configureStore } from "@reduxjs/toolkit";
import  UserSlice  from "./features/UserSlice";
import  PostSlice  from "./features/PostSlice";

export const store=configureStore({
    reducer:{user:UserSlice,post:PostSlice}
});