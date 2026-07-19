import Students_card from "./Student_card";
import Add from "./Add";
import {useState} from 'react';
import "../App.css";
let idx=0;
export default function Students() {
    const [students,setStudents]=useState([]);
    const [name,setName]=useState('');
    const [branch,setBranch]=useState('');
    const [naame,setNaame]=useState('');
    const [braanch,setBraanch]=useState('');
    const [eid,setEid]=useState(null);
    const [fil,setFil]=useState(false);
    const [b,setB]=useState(null);
    function handleAdd() {
        if(naame==='' || braanch==='') {
            alert('Fill the values first');
            return;
        }
        else {
            setStudents(prev => [
                ...prev,
                {id:idx++,name:naame,branch:braanch,active:true}
            ]
            );
            setNaame('');
            setBraanch('');
        }
    }
    function handledelete(id) {
        setStudents(prev=>
            prev.filter(stu=>{
                if(stu.id!==id)
                    return true;
                else
                    return false;
            })
        )
    }
    function handleedit(student) {
        setEid(student.id);
        setName(student.name);
        setBranch(student.branch)
    }
    function handlesave(id) {
        setStudents(prev =>
            prev.map(stu =>
                stu.id === id
                    ? { ...stu, name, branch }
                    : stu
            )
        );
        setEid(null);
    }
    function handleSearch() {
        setFil(true);
    }
    function handlereset() {
        setFil(false);
        setB("");
    }
    return(
        <div className='a'>
            <h1>Student Management System</h1>
        <Add 
            add={handleAdd} 
            naame={naame} 
            setNaame={setNaame} 
            braanch={braanch} 
            setBraanch={setBraanch} 
        />
        {students.length>0? (
        <>
        <h1>Students</h1>
        <div className="search-row">
            
            <label htmlFor="branch-filter"><h4>Filter through Branch</h4></label>
            <input id="branch-filter" type='text' value={b} onChange={(e)=>setB(e.target.value)} />
            <div className="search-actions">
                <button type='submit' onClick={()=>{handleSearch()}}>go</button>
                <button className="new" type='submit' onClick={()=>{handlereset()}}>reset</button>
            </div>
        </div>
        <div className="container">
            {students.map((student)=>{
                return (b==null || b=="" || student.branch.toLowerCase() === b.toLowerCase()) ? (
                    <Students_card 
                        key={student.id} 
                        editid={eid===student.id} 
                        student={student} 
                        delete={handledelete} 
                        edit={handleedit} 
                        save={handlesave} 
                        setName={setName} 
                        setBranch={setBranch} 
                        setNaame={setNaame} 
                        setBraanch={setBraanch} 
                    />
                ) : null;
            })}
        </div>
        </>
        ):(
            <p> No students </p>
        )}
        </div>
    )
}