import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from "axios";

export const getusers=createAsyncThunk("user/get" , async()=>{
    try{
        let result=await axios.get("http://localhost:5000/user", { withCredentials: true });
        return result

    } catch (error) {
        console.log(error)

    }
});

export const adduser=createAsyncThunk("user/add" , async(newuser)=>{
    try{
        let result=await axios.post("http://localhost:5000/user/add", newuser, { withCredentials: true });
        return result

    } catch (error) {
        console.log(error)

    }
});

export const deleteuser=createAsyncThunk("user/delete" , async(id)=>{
    try{
        let result=await axios.delete(`http://localhost:5000/user/${id}`, { withCredentials: true });
        return result

    } catch (error) {
        console.log(error)

    }
});
export const edituser=createAsyncThunk("user/edit" , async({id,edited})=>{
    try{
        let result=await axios.put(`http://localhost:5000/user/${id}`, edited, { withCredentials: true });
        return result

    } catch (error) {
        console.log(error)

    }
});






const initialState = {
  userlist:[],
  status:null
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
  },

  extraReducers: (builder) => {
    builder
    //Get
      .addCase(getusers.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getusers.fulfilled, (state, action) => {
        state.status = "success";
        state.userlist = action.payload.data.users;
      })
      .addCase(getusers.rejected, (state) => {
        state.status = "fail";
      })
     .addCase(adduser.pending, (state) => {
        state.status = "pending";
      })
      .addCase(adduser.fulfilled, (state) => {
        state.status = "success";
    
      })
      .addCase(adduser.rejected, (state) => {
        state.status = "fail";
      })
          .addCase(deleteuser.pending, (state) => {
        state.status = "pending";
      })
      .addCase(deleteuser.fulfilled, (state) => {
        state.status = "success";
    
      })
      .addCase(deleteuser.rejected, (state) => {
        state.status = "fail";
      })
     .addCase(edituser.pending, (state) => {
        state.status = "pending";
      })
      .addCase(edituser.fulfilled, (state) => {
        state.status = "success";
    
      })
      .addCase(edituser.rejected, (state) => {
        state.status = "fail";
      })
  },
})

// Action creators are generated for each case reducer function


export default userSlice.reducer