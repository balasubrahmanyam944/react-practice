import {useState} from 'react'

export default function (){
    const [currentName, setCurrentName] = useState("");
    const [names,setNames] = useState([]);

    const onAdd=()=>{
        setNames((names)=>[...names,currentName]);
        setCurrentName("");
    }
    const onDelete=(index)=>{
        const newName= names.filter((_,i)=> i !== index)
        setNames(newName)
    }
    return(
        <>
        <input type="text" placeholder="Type task" onChange={(e)=>setCurrentName(e.target.value)} value={currentName}></input>
        <button onClick={onAdd}>+Add</button>
        {names.map((name, index)=><div key={index}>{name}<button onClick={()=>onDelete(index)}>Delete</button></div>)}
        </>
    )
}