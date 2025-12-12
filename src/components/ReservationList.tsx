import { useGlobalContext } from '../hooks/useGlobalContext';

import { ReservationListItem } from './ReservationListItem';

export const ReservationList = () => {
  const { contextState } = useGlobalContext();
  const { reservations } = contextState;

  return (
    <>
    {
      reservations.length == 0 ? 
      <div className='flex w-full justify-center p-4'>There is not reservations. Please Check our hotels</div>
      :
      <div className='flex flex-wrap w-full justify-self-center justify-center' >
      {
        reservations.map(reservation => (
           <ReservationListItem key={reservation.id}
                            reservation={ reservation } 
           />
        ))
      }
    </div>
    }
    
    </>
  )
}
