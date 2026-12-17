import { configureStore } from '@reduxjs/toolkit'
import { studentsSlice,attendanceSlice,filtersSlice } from './slices'
const persist=()=>next=>action=>{const r=next(action),s=store.getState();localStorage.setItem('attendance-students',JSON.stringify(s.students));localStorage.setItem('attendance-records',JSON.stringify(s.attendance));return r}
export const store=configureStore({reducer:{students:studentsSlice.reducer,attendance:attendanceSlice.reducer,filters:filtersSlice.reducer},middleware:g=>g().concat(persist)})
