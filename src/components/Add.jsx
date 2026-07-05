export default function Add({add,name,setName,branch,setBranch}) {
    return(
        <div>
            <input type='text' value={name} onChange={(e)=>setName(e.target.value)} /><br />
            <input type='text' value={branch} onChange={(e)=>setBranch(e.target.value)} /><br />
            <button onClick={add}>add</button>
        </div>
    )
}