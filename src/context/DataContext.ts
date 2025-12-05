import { createContext } from "react";
import { Hotel, Reservation, DispatchActionsType} from "../interfaces/interfaces";

export type ContextStateType = {
    hotels : Hotel[] | [] ,
    reservations : Reservation[] | []     
}
                        
interface DataContext {
    contextState : ContextStateType
    dispatch : (action : DispatchActionsType) => void
    
} 

export const DataContext = createContext<DataContext>({} as DataContext)