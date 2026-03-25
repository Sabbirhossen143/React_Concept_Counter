import { useState } from "react"

export default function Player() {

    const [score,setscore]= useState(0);
    const [sixes,setsixes]= useState(0);
    const [fours,setfours]= useState(0);

    const hanndlesingle = () => {
        const add1run = score + 1 ;
        setscore(add1run)
    }

    const hanndledouble = () => {
        const add2run = score + 2 ;
        setscore(add2run)
    }

    const hanndleFour = () => {
        const add4run = score + 4 ;
        const countfours = fours + 1 ;
        setfours(countfours)
        setscore(add4run)
    }

    const hanndleSix = () => {
        const add6run = score + 6 ;
        const countsixes = sixes + 1 ;
        setsixes(countsixes)
        setscore(add6run)
    }

    return(
        <div>
            <h2>Batsman : Sabbir Hossen </h2>

            {
               score > 50 && <p>Your Score is : 50 </p> 
            }

            {
                score > 100 && <p>Your Score is : 100 </p>
            }

            <h4>Score : {score}</h4>
            <h4>Count Sixes : {sixes}</h4>
            <h4>Count Fours : {fours}</h4>
            <button onClick={hanndlesingle}>1 Run</button>
            <button onClick={hanndledouble}>2 Run</button>
            <button onClick={hanndleFour}>Four </button>
            <button onClick={hanndleSix}> Six </button>
        </div>
    )
}