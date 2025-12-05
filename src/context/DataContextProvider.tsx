import { DataContext } from "./DataContext";
import { ContextReducer } from "./ContextReducer"

type ChildrenProvider = {
    children : JSX.Element | JSX.Element[]
}

export const DataContextProvider = ({children} : ChildrenProvider) => {
    const { contextState, dispatch } = ContextReducer();

    return (
        <DataContext.Provider value={ {
            contextState : contextState,
            dispatch : dispatch
        }}>
            { children }
        </DataContext.Provider>    
  )
}
