import { ContextStateType} from '../context/DataContext'

export const saveData = (keyName : string, state : ContextStateType ) =>  {
    localStorage.setItem(keyName, JSON.stringify(state))
}

export const loadData = (keyName : string) => {
    const stateData = localStorage.getItem(keyName);
    
   return stateData ? JSON.parse(stateData) : { hotels : [], reservations : []};
}