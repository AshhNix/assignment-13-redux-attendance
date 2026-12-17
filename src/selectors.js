import { createSelector } from '@reduxjs/toolkit'
const selectStudents=s=>s.students
const selectAttendance=s=>s.attendance
export const selectPercentages=createSelector([selectStudents,selectAttendance],(students,records)=>students.map(student=>{
 const mine=records.filter(r=>r.studentId===student.id),present=mine.filter(r=>r.status==='present').length
 return {...student,percentage:mine.length?Math.round(present/mine.length*100):0,total:mine.length}
}))
