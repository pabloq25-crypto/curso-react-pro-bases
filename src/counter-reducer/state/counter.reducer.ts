import { CounterAction } from '../actions/actions';
import * as constants from '../actions/constants';
import { CounterState } from "../interfaces/interfaces";

export const counterReducer = ( state:CounterState, action: CounterAction ) : CounterState => {
    
    const { counter, changes } = state;

    switch (action.type) {
        case constants.RESET:
            return {
                counter: 0,
                changes: 0,
                previous: 0
            }
        case constants.INCREASE_BY:
            return {
                counter: counter + action.payload.value,
                changes: changes + 1,
                previous: counter
            }
        default:
            return state;
    }
}