import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from "axios";

export const getproducts=createAsyncThunk("product/get" , async()=>{
    try{
        const result=await axios.get("http://localhost:5000/product");
        return result.data.products

    } catch (error) {
        console.log(error)

    }
});

export const addproduct=createAsyncThunk("product/add" , async(newproduct)=>{
    try{
        const result=await axios.post("http://localhost:5000/product/add", newproduct);
        return result.data

    } catch (error) {
        console.log(error)

    }
});

export const deleteproduct=createAsyncThunk("product/delete" , async(id)=>{
    try{
        const result=await axios.delete(`http://localhost:5000/product/${id}`);
        return result.data

    } catch (error) {
        console.log(error)

    }
});
export const editproduct=createAsyncThunk("product/edit" , async({id,edited})=>{
    try{
        const result=await axios.put(`http://localhost:5000/product/${id}`, edited);
        return result.data

    } catch (error) {
        console.log(error)

    }
});






const initialState = {
  productlist:[],
  status:null
}

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
  },

  extraReducers: (builder) => {
    builder
    //Get
      .addCase(getproducts.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getproducts.fulfilled, (state, action) => {
        state.status = "success";
        state.productlist = action.payload || [];
      })
      .addCase(getproducts.rejected, (state) => {
        state.status = "fail";
      })
     .addCase(addproduct.pending, (state) => {
        state.status = "pending";
      })
      .addCase(addproduct.fulfilled, (state) => {
        state.status = "success";
    
      })
      .addCase(addproduct.rejected, (state) => {
        state.status = "fail";
      })
          .addCase(deleteproduct.pending, (state) => {
        state.status = "pending";
      })
      .addCase(deleteproduct.fulfilled, (state) => {
        state.status = "success";
    
      })
      .addCase(deleteproduct.rejected, (state) => {
        state.status = "fail";
      })
     .addCase(editproduct.pending, (state) => {
        state.status = "pending";
      })
      .addCase(editproduct.fulfilled, (state) => {
        state.status = "success";
    
      })
      .addCase(editproduct.rejected, (state) => {
        state.status = "fail";
      })
  },
})

// Action creators are generated for each case reducer function


export default productSlice.reducer