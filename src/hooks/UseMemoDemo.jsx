

// function UseMemoDemo(){

// }

import { useMemo, useState } from "react";

// export default function UseMemoDemo({ users }) {
//   const [search, setSearch] = useState("");
//   const [count, setCount] = useState(0);

//   const filteredUsers = users.filter(user => {
//     console.log("Filtering:");
//     return user.name.toLowerCase().includes(search.toLowerCase());
//   });

//   console.log(filteredUsers)
//   return (
//     <>
//     <h2>Unrelated Counter: {count}</h2>
//       <button onClick={() => setCount(count + 1)}>
//         Increase Counter
//       </button>

//       <br /><br />
//       <input
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         placeholder="Search..."
//       />

//       <ul>
//         {filteredUsers.map(user => (
//           <li key={user.id}>{user.name}</li>
//         ))}
//       </ul>
//     </>
//   );
// }


export default function UseMemoDemo({users}){

    const [search,setSearch] = useState("")
const [count, setCount] = useState(0);


    const filteredUsers = useMemo(()=>{
        
    console.log("filter users")
        return users.filter(user=>
         user.name.toLowerCase().includes(search.toLowerCase())
    )},[users,search])

    console.log(filteredUsers)

    return(
        <>
 <h2>Unrelated Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increase Counter
      </button>

      <br /><br /> 
         <input
            value={search}
            placeholder="Search"
            onChange={(e)=>setSearch(e.target.value)}
        />
        <ul>
            {filteredUsers.map(user=>(
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
        </>
    )
}