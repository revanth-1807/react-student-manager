import "../App.css";
export default function Student_card(props) {
    return (
        <div className="card">
            <b>ID : {props.student.id}</b><br />
            <b>Name : {props.student.name}</b><br />
            <b>Branch : {props.student.branch}</b><br />
            <b>Status : {props.student.active ? "Present" : "Absent"}</b><br />
            <button onClick={()=>{
                props.delete(props.student.id)
            }}>Delete</button>
        </div>
    );
}