import { ReservationList } from "../components/ReservationList";

export const Reservations = () => {
  return (
     <section className="mx-3 flex flex-col min-h-96 sm:px-16
             md:max-w-3xl md:justify-self-center">
         <ReservationList/>
      </section>
  )
}
