import Students_card from "./Student_card";
import Add from "./Add";
import {useState} from 'react';
import "../App.css";
let idx=0;
export default function Students() {
    const [students,setStudents]=useState([]);
    const [name,setName]=useState('');
    const [branch,setBranch]=useState('');
    function handleAdd() {
        setStudents([
            ...students,
            {id:idx++,name:name,branch:branch,active:true}
        ]
        )
        setName('');
        setBranch('');
    }
    function handledelete(id) {
        setStudents(
            students.filter(stu=>{
                if(stu.id!==id)
                    return true;
                else
                    return false;
            })
        )
    }
    return(
        <div>
        <Add 
            add={handleAdd} 
            name={name} 
            setName={setName} 
            branch={branch} 
            setBranch={setBranch} 
        />
        <h1>Students</h1>
        <div className="container">
            {students.map((student)=>{
                return <Students_card key={student.id} student={student} delete={handledelete}/>;
            })}
        </div>
        </div>
    )
}