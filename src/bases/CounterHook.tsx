import { useCounter } from '../hooks/useCounter';

type Props = {
    initialValue: number;
}

export const CounterHook = ({initialValue = 0} : Props) => {

    const { counter, elementToAnimate, handleClick } = useCounter({maxCount: 15});

    return (
        <>s
            <h1>CounterHook:</h1>
            <h2 ref={elementToAnimate}>{ counter }</h2>
            <button onClick={ handleClick }>+1</button>
        </>
    )
}