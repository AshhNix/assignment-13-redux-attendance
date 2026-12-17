import { useMemo } from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { BarChart,Bar,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis } from 'recharts'
import { mark,setDate,setCourse } from './slices'
import { selectPercentages } from './selectors'
import './App.css'

function App(){
 const dispatch=useDispatch(),students=useSelector(selectPercentages),records=useSelector(s=>s.attendance),filter=useSelector(s=>s.filters)
 const visible=useMemo(()=>students.filter(s=>filter.course==='All'||s.course===filter.course),[students,filter.course])
 const chart=visible.map(s=>({name:s.name.split(' ')[0],percentage:s.percentage}))
 function markStudent(id,status){dispatch(mark({studentId:id,date:filter.date,status}))}
 function exportCsv(){const csv=['Name,Roll,Percentage',...students.map(s=>`${s.name},${s.roll},${s.percentage}%`)].join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='attendance.csv';a.click();URL.revokeObjectURL(url)}
 return <main><header><div><p>Student operations</p><h1>Attendance Desk</h1></div><button onClick={exportCsv}>Export CSV</button></header><section className="controls"><label>Date<input type="date" value={filter.date} onChange={e=>dispatch(setDate(e.target.value))}/></label><label>Course<select value={filter.course} onChange={e=>dispatch(setCourse(e.target.value))}><option>All</option><option>Computer Science</option></select></label></section><section className="cards">{visible.map(s=>{const record=records.find(r=>r.studentId===s.id&&r.date===filter.date);return <article key={s.id} className={s.percentage<75?'low':''}><div><h2>{s.name}</h2><small>{s.roll} · {s.course}</small></div><b>{s.percentage}%</b><div className="actions"><button className={record?.status==='present'?'active':''} onClick={()=>markStudent(s.id,'present')}>Present</button><button className={record?.status==='absent'?'active absent':''} onClick={()=>markStudent(s.id,'absent')}>Absent</button></div>{s.percentage<75&&<span className="alert">Low attendance alert</span>}</article>})}</section><section className="chart"><h2>Attendance percentages</h2><ResponsiveContainer width="100%" height={300}><BarChart data={chart}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name"/><YAxis domain={[0,100]}/><Tooltip/><Bar dataKey="percentage" fill="#7c3aed" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></section></main>
}
export default App
