import '../App.css'

export default function Add({add,naame,setNaame,braanch,setBraanch}) {
    return(
        <div className='b'>
            <h4>Add students: </h4>
            <input type='text' value={naame} onChange={(e)=>setNaame(e.target.value)} /><br />
            <input type='text' value={braanch} onChange={(e)=>setBraanch(e.target.value)} /><br />
            <button onClick={add}>add</button>
        </div>
    )
}