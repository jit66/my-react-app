export default function PropDrill({user}){
    return <Child user={user}/>
}

function Child({user}){
    return <GrandChild user={user}/>
}

function GrandChild({user}){
    return <h1>Hello {user}</h1>
}
