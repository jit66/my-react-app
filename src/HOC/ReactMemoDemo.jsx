import { useState } from "react";
import React from "react";

// without memo

// function Children({name}){
//     console.log("child render");
//     return <h1>hello {name}</h1>
    
// }

// export default function ReactMemoDemo(){
//     const [count,setCount] = useState(0);
//     console.log("parent render")
//     return(
//         <>
//         <h1>Count:{count}</h1>
//         <button onClick={()=>setCount(count + 1)}>
//         Increase
//         </button>
//         <Children name="jeet" />
//         </>
//     )
// }



// react memo 

const Children = React.memo(function Children({name}){
    console.log("child render");
    return <h1>hello {name}</h1>
    
});

export default function ReactMemoDemo(){
    const [count,setCount] = useState(0);
    console.log("parent render")
    return(
        <>
        <h1>Count:{count}</h1>
        <button onClick={()=>setCount(count + 1)}>
        Increase
        </button>
        <Children name="jeet" />
        </>
    )
}