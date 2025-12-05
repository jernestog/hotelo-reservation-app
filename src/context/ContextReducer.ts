import { useReducer, Reducer } from "react";
import { DispatchActionsType} from "../interfaces/interfaces";
import { ContextStateType } from "./DataContext";
import { saveData, loadData } from "../utilities/DataStorage";


const initialData : ContextStateType = loadData('stateData');

const contextReducer: Reducer<ContextStateType, DispatchActionsType> = (state : ContextStateType, action : DispatchActionsType ) => {
    switch (action.type) {
        case 'setHotels': 
            return {
                ...state,
                hotels : action.payload
            }

        case 'addReservation': 
            return {
                ...state,
                reservations : [...state.reservations, action.payload]
            }
        case "updateReservation": 
            return {
                ...state,
                reservations : [...state.reservations.splice(state.reservations.findIndex(index => index.id === action.payload.id), 1 , action.payload.reservation)]  }
        case "saveData": 
                localStorage.setItem('stateData', JSON.stringify(state))
        default:
            return state;
    }
}

export const ContextReducer = () => {
   const [ contextState, dispatch ] = useReducer(contextReducer, initialData)

    return ({
        contextState,
        dispatch
    })
}
