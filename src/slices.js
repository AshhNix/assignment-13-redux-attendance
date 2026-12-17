import { createSlice } from '@reduxjs/toolkit'
const studentsSeed=[
 {id:1,name:'Aarav Sharma',roll:'CS-101',course:'Computer Science'},
 {id:2,name:'Mia Rodriguez',roll:'CS-102',course:'Computer Science'},
 {id:3,name:'Ethan Walker',roll:'CS-103',course:'Computer Science'},
 {id:4,name:'Zara Khan',roll:'CS-104',course:'Computer Science'},
]
const attendanceSeed=[{id:'1-2026-12-15',studentId:1,date:'2026-12-15',status:'present'}, {id:'2-2026-12-15',studentId:2,date:'2026-12-15',status:'absent'}]
export const studentsSlice=createSlice({name:'students',initialState:JSON.parse(localStorage.getItem('attendance-students')||'null')||studentsSeed,reducers:{}})
export const attendanceSlice=createSlice({name:'attendance',initialState:JSON.parse(localStorage.getItem('attendance-records')||'null')||attendanceSeed,reducers:{
 mark:(s,a)=>{const {studentId,date,status}=a.payload,id=`${studentId}-${date}`;if(!s.some(x=>x.id===id))s.push({id,studentId,date,status})},
 update:(s,a)=>{const x=s.find(x=>x.id===a.payload.id);if(x)x.status=a.payload.status}
}})
export const filtersSlice=createSlice({name:'filters',initialState:{date:new Date().toISOString().slice(0,10),course:'All'},reducers:{setDate:(s,a)=>{s.date=a.payload},setCourse:(s,a)=>{s.course=a.payload}}})
export const {mark,update}=attendanceSlice.actions
export const {setDate,setCourse}=filtersSlice.actions
