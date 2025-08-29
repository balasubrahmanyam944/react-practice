import {useState} from 'react'

export default function Show(){
    const [isShow, setIsShow]=useState(false)
    return(
        <>
        <button onClick={(e)=>setIsShow(!isShow)}>{isShow ? "Hide" : "Show"}</button>
        {isShow && <p>This is a hidden text!</p>}
        </>
    )
}