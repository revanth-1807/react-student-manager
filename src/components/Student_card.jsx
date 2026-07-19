import "../App.css";

export default function Student_card(props) {

    if (props.editid) {
        return (
            <div className="card">
                <b>ID : {props.student.id}</b><br />
                <input defaultValue={props.student.name} onChange={(e)=>props.setName(e.target.value)} />
                <input defaultValue={props.student.branch} onChange={(e)=>props.setBranch(e.target.value)} />
                <br />
                <b>Status : {props.student.active ? "Present" : "Absent"}</b><br />
                <button onClick={() => {
                    props.delete(props.student.id);
                }}>
                    Delete
                </button>
                <button onClick={() => {
                    props.save(props.student.id);
                }}>
                    Save
                </button>
            </div>
        );
    }

    return (
        <div className="card">
            <b>ID : {props.student.id}</b><br />
            <b>Name : {props.student.name}</b><br />
            <b>Branch : {props.student.branch}</b><br />
            <b>Status : {props.student.active ? "Present" : "Absent"}</b><br />

            <button onClick={() => {
                props.delete(props.student.id);
            }}>
                Delete
            </button>
            <button onClick={() => {
                props.edit(props.student);
            }}>
                Edit
            </button>
        </div>
    );
}