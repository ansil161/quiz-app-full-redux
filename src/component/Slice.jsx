import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export let fetchs=createAsyncThunk(
    "quis/an",
    async()=>{
        let a=await fetch("http://localhost:3000/questions")
        let b= await a.json()
        return b

    }
)


const initialState={
    data:[],
    loading:false,
    error:null,
    select:"",
    mark:0,
    questionno:1,
    time:30
    
}
let slice=createSlice({
    name:"quiz",
    initialState,
  reducers:{
    selectanswer:(state,action)=>{
        state.select=action.payload 
        



    },
    incmark:(state,action)=>{
        state.mark=state.mark +1
        

    },
    nextque:(state,action)=>{
        state.questionno=state.questionno+1
        state.select=""
        state.time=30

    },
    timer:(state,action)=>{
        state.time-=1
        
    }

  },
    extraReducers:(builder)=>{
        builder
        .addCase(fetchs.pending,(state,action)=>{
            state.loading=true


        })

        .addCase(fetchs.fulfilled,(state,action)=>{
            state.loading=false
            state.data=action.payload



        })
        .addCase(fetchs.rejected,(state,action)=>{
        
            state.error=action.payload



        })

        }


    
})

export const{loading,error,selectanswer,nextque,incmark,timer}=slice.actions
export default slice.reducer