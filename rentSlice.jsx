import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import axios from "axios"


// Read
export const readThunk = createAsyncThunk("rentSlice/readThunk", async() => {
    try{
        const myResult = await axios.get("http://localhost:4500/")
        return myResult.data
    }catch(err){
        console.log(err)
    }
})

// Create
export const addThunk = createAsyncThunk("rentSlice/addThunk", async(newRent) => {
    try{
        const myResult = await axios.post("http://localhost:4500/add", newRent)
        return myResult.data
    }catch(err){
        console.log(err)
    }
})

// Update: we receive the id and the new values together as one object
export const updateThunk = createAsyncThunk("rentSlice/updateThunk", async({id, data}) => {
    try{
        const myResult = await axios.put(`http://localhost:4500/update/${id}`, data)
        return myResult.data
    }catch(err){
        console.log(err)
    }
})

// Delete: we return the id so the reducer can remove it from the list
export const deleteThunk = createAsyncThunk("rentSlice/deleteThunk", async(id) => {
    try{
        await axios.delete(`http://localhost:4500/delete/${id}`)
        return id
    }catch(err){
        console.log(err)
    }
})


const initialState = {
    properties : [],
    isLoading: false,
    msg: null
}

const rentSlice = createSlice(
    {
        name: "rentSlice",
        initialState,
        reducers: {},
        extraReducers: (builder) => {
            // Read
            builder
                .addCase(readThunk.pending, (state, action) => {
                    state.isLoading = true
                })
                .addCase(readThunk.fulfilled, (state, action) => {
                    state.isLoading = false
                    state.properties = action.payload.rentData
                    state.msg = action.payload.message
                })
                .addCase(readThunk.rejected, (state, action) => {
                    state.msg = action.error.message
                })

            // Create
            builder
                .addCase(addThunk.pending, (state, action) => {
                    state.isLoading = true
                })
                .addCase(addThunk.fulfilled, (state, action) => {
                    state.isLoading = false
                    state.msg = "Rent Added!"
                })
                .addCase(addThunk.rejected, (state, action) => {
                    state.msg = action.error.message
                })

            // Update
            builder
                .addCase(updateThunk.pending, (state, action) => {
                    state.isLoading = true
                })
                .addCase(updateThunk.fulfilled, (state, action) => {
                    state.isLoading = false
                    state.properties = state.properties.map(
                        (p) => p._id === action.payload._id ? action.payload : p
                    )
                    state.msg = "Rent Updated!"
                })
                .addCase(updateThunk.rejected, (state, action) => {
                    state.msg = action.error.message
                })

            // Delete
            builder
                .addCase(deleteThunk.pending, (state, action) => {
                    state.isLoading = true
                })
                .addCase(deleteThunk.fulfilled, (state, action) => {
                    state.isLoading = false
                    state.properties = state.properties.filter(
                        (p) => p._id !== action.payload
                    )
                    state.msg = "Rent Deleted!"
                })
                .addCase(deleteThunk.rejected, (state, action) => {
                    state.msg = action.error.message
                })
        }
    }
)

// export const {} = rentSlice
export default rentSlice.reducer
