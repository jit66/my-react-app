import { useEffect, useState } from "react"

// function UseEffectDemo(){

//     const [count,setCount] = useState(0)

//     useEffect(()=>{
//         console.log("render")
//     },[])
//     return(
//         <div>
//             <h1>Count : {count}</h1>
//             <button onClick={()=> setCount(count+1)}>
//                 Increase</button>
//         </div>
//     )
// }




// with cleartimer

// function UseEffectDemo(){

//     const [count,setCount] = useState(0)

//     useEffect(()=>{
//         console.log("render")
//         // const id = setInterval(() => {
//         //     console.log("interval")
            
//         // }, 1000);

//         return ()=>{
//             clearInterval(id)
//         }

//     },[])
    
//     return<h1>rcrfvcr</h1>
// }



// fetchApi

// function UseEffectDemo(){
//     const [users,setUsers]=useState([]);

//     useEffect(()=>{
//         fetch("https://jsonplaceholder.typicode.com/users")
//         .then(res=> res.json())
//         .then(data => setUsers(data))
//     },[])

//     return(
//         <>
//         {users.map((user)=>
//             <p key={user.id}>{user.name}</p>
//         )}
//         </>
//     )
// }




// Fetch Data When Search Changes (Real App Example)


function UseEffectDemo(){
    const[query,setQuery] = useState("");

    useEffect(()=>{
        console.log("render",)
        if(query === "") return;

        console.log("searc for",query)
    },[query])

    return(
        <input
            value={query}
            onChange={e=> setQuery(e.target.value)}
            placeholder="Seagrch"
        
        />
    )
}

export default UseEffectDemo