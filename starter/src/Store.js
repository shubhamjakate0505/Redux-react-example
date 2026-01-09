import { configureStore } from '@reduxjs/toolkit'
import { CounterSlice } from './redux/Slice/CounterSlice'

export default configureStore({
  reducer: {
    counter:CounterSlice.reducer
  },
})