
import { useContext } from 'react';
import { DataContext } from '../context/DataContext';

export const useGlobalContext = () => {

    const { contextState, dispatch } = useContext(DataContext);
    
  return (
      {
        contextState,
        dispatch
      }
  )
}

