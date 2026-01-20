import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const fetchAsyncData = createAsyncThunk('fetchAsyncData',async() =>{
    const data =await fetch('https://swapi.dev/api/people/1/')
    const outputData = data.json()
    return outputData
})
const datafetchSlice=createSlice({
    name: "dataFetch",
    initialState: {
        loading:false,
        data:[],
    },
    reducers:{},
    extraReducers: (builder)=>{
        builder.addCase(fetchAsyncData.pending,(state)=>{
        state.loading = true
        });
        builder.addCase(fetchAsyncData.fulfilled,(state,action)=>{
            state.loading=false
            state.data=action.payload
        });
        builder.addCase(fetchAsyncData.rejected,(state)=>{
            state.loading=false
        })
    }

})

export default datafetchSlice.reducer