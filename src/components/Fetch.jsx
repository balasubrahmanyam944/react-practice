import {useEffect, useState} from 'react'

export default function Fetch(){
    const [users, setUsers] = useState([])

    useEffect(()=>{
        async function DataFetch(){
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        console.log(data)
        setUsers(data);
    }
    DataFetch();
    },[])

    return(
        <>
        <ul>
      {users.map((user) => (
        <li key={user.id}>
          <strong>{user.name}</strong> – {user.email}
        </li>
      ))}
    </ul>
        </>
    )
}