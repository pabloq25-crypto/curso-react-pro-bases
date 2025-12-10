import { useState } from 'react'

type Props = {
    initialValue: number;
}

type CounterState = {
    counter:  number;
    clicks : number;
}

export const CounterBy = ({initialValue = 0} : Props) => {
    const [counterState, setcounter] = useState<CounterState>({
        counter: initialValue,
        clicks: 0
    });

    const { counter, clicks } = counterState; 

    const handleClick = (value : number) => {
        setcounter({
            counter: counter + value,
            clicks: clicks + 1
        })
    }
    
    return (
        <>
            <h1>CounterBy: { counter }</h1>
            <h1>Clicks: { clicks }</h1>
            <button onClick={ () => handleClick(1) }>+1</button>
            <button onClick={ () => handleClick(5) }>+5</button>
        </>
    )
}