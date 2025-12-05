import { useQuery } from "@tanstack/react-query";
import { getData } from "../utilities/getData";
import { useGlobalContext } from "./useGlobalContext";


export const useHotelsData = () => {
    const { dispatch } = useGlobalContext();
    const hotelQuery = useQuery(["hotels"], getData, {
        onSuccess(data) {
            dispatch({
                type : "setHotels",
                payload : data
            });
           dispatch({ type : 'saveData'});
        },
        refetchOnMount : false
    });
  
}


