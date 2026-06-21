import Students_card from "./Student_card";
import "../App.css";
export default function Students() {
    const students=[
        { id: 1, name: "Revanth", branch: "CSE", active: true },
      { id: 2, name: "Rahul", branch: "ECE", active: false },
      { id: 3, name: "Rohit", branch: "MECH", active: true },
      { id: 4, name: "Ramesh", branch: "CIVIL", active: false },
      { id: 5, name: "Ravi", branch: "EEE", active: true },
    ]
    return(
        <div className="container">
        {students.map((student)=>{
            return <Students_card key={student.id} student={student} />;
        })}
        </div>
    )
}