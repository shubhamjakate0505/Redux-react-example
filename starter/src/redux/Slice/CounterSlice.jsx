import { createSlice } from '@reduxjs/toolkit'

const initialState={
    value:100,
}
export const CounterSlice=createSlice(
    {
        name:"counter",
        initialState,
        reducers:{
            increment :(State)=>{
                State.value+=1
            },
            decrement:(State)=>{
                State.value-=1;
            }
        }
    }
)

export const {increment,decrement}=CounterSlice.actions;
export default CounterSlice.reducer;