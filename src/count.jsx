import { useState } from "react"

export default function Counter(){

    const [click,setclick] = useState(0);

    const handleclick = () =>  {
        const newclick = click + 1;
        setclick(newclick);
    }

    const CounterStyle = {
        border : '2px solid black'
        
    }


    return (
        <div style= {CounterStyle}>
            <h3>Count  : {click}</h3>
            <button onClick={handleclick}>Add</button>
        </div>

    )
}