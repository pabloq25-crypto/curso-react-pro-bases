import * as constants from "./constants";

export type CounterAction = 
    | {type: 'increaseBy', payload: {value: number;}}
    | {type: 'reset'};

export const doReset = ():CounterAction => ({
    type: constants.RESET
})

export const doIncreaseBy = (value : number):CounterAction => ({
     type: constants.INCREASE_BY, payload: {value}
})
