import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UseEffectDemo  from './hooks/UseEffectDemo'
import ReactMemoDemo from './HOC/ReactMemoDemo'
import UseMemoDemo from './hooks/UseMemoDemo'
import PropDrill from './basics/PropDrill'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// const users = [
//   { id: 1, name: "Jeet" },
//   { id: 2, name: "Rahul" },
//   { id: 3, name: "Ankit" },
//   { id: 4, name: "Priya" },
//   { id: 5, name: "Neha" },
//   { id: 6, name: "Amit" },
//   { id: 7, name: "Sonal" },
//   { id: 8, name: "Karan" },
//   { id: 9, name: "Riya" },
//   { id: 10, name: "Vikas" }
// ];
function App(){
  const user = "hede"
  return(
    <>
    {/* <UseEffectDemo/> */}
    {/* <ReactMemoDemo/> */}
    {/* <UseMemoDemo users={users}/> */}
    {/* <UseCallbackDemo users={users}/> */}
    <PropDrill user={user}/>
    </>
  )
}

export default App
