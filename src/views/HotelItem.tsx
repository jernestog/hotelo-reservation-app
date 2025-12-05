import { useParams, useLocation } from "react-router-dom";

import { useGlobalContext } from "../hooks/useGlobalContext";
import { ReservationForm } from "../components/ReservationForm";

export const HotelItem = () => {
    const { id } = useParams();
    const location = useLocation()
    const { contextState } = useGlobalContext();
    const { hotels, reservations } = contextState;
    
    const locationWordArr = location.pathname.split('/');
    const locationKeyWord = locationWordArr[1];
    
    const item = {
        hotel : hotels.find(hotel => hotel.id === id)!,
        reservations : reservations.find(reservation => reservation.id === id)!
    }
  return ( 
    <>
      {locationKeyWord == 'hotels' && <ReservationForm formType="createReservation" item={item.hotel}/>}
      {locationKeyWord == 'reservations' && <ReservationForm formType="updateReservation" item={item.reservations}/>}
    </>
  )
}
