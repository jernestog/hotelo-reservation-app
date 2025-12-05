import { useEffect } from "react"
import { BrowserRouter as Router,  Routes, Route, Link, useLocation} from "react-router-dom"
import { HotelList } from "../components/HotelList"
import { HotelItem } from "./HotelItem"
import { HotelHome } from "./HotelHome"
import { About } from "./About"
import { ReservationList } from "../components/ReservationList"
import { Footer } from "../components/Footer"

   const ScrollTop = ()  => {
      const { pathname } = useLocation();

      useEffect(() => {
        window.scrollTo(0,0);
      }, [pathname])
       return null;
    }
export const HotelMain = () => {  
 
  return (
      <>
        <Router basename="/hotelo-reservation-app">
          <nav className="flex justify-around pt-4 pb-2 md:justify-evenly md:p-6 
                          bg-indigo-800" >
            <Link to={"/"} className="flex flex-col md:flex-row md:items-end">
             <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><title>Home-alt1 SVG Icon</title><path d="M21 19v-6.733a4 4 0 0 0-1.245-2.9L13.378 3.31a2 2 0 0 0-2.755 0L4.245 9.367A4 4 0 0 0 3 12.267V19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2"/><path d="M9 15a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6H9z"/></svg>

             <span className="font-semibold hidden md:block md:text-xl md:mx-2 text-white">Home</span>
            </Link>
           
            <Link to={"/hotels"} className="flex flex-col md:flex-row md:items-end">
               <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 24 24">
               <path fill="#fff" d="M5 21q-.825 0-1.412-.587T3 19V9q0-.825.588-1.412T5 7h2V5q0-.825.588-1.412T9 3h6q.825 0 1.413.588T17 5v6h2q.825 0 1.413.588T21 13v6q0 .825-.587 1.413T19 21h-6v-4h-2v4zm0-2h2v-2H5zm0-4h2v-2H5zm0-4h2V9H5zm4 4h2v-2H9zm0-4h2V9H9zm0-4h2V5H9zm4 8h2v-2h-2zm0-4h2V9h-2zm0-4h2V5h-2zm4 12h2v-2h-2zm0-4h2v-2h-2z"/></svg>
               <span className="font-semibold hidden md:block md:text-xl md:mx-2 text-white">Hotels</span>
            </Link>
            <Link to={"/about"} className="flex flex-col md:flex-row md:items-end">
                <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 16 16" fill="none"><path fill="#fff" fillRule="evenodd" clipRule="evenodd" d="M5.5 6a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3m0 1.5a3 3 0 1 0 0-6a3 3 0 0 0 0 6m-3.029 2.886c-.777.54-.971 1.063-.971 1.306c0 .446.362.808.808.808h6.384a.808.808 0 0 0 .808-.808c0-.244-.194-.767-.971-1.306C7.792 9.875 6.719 9.5 5.5 9.5c-1.218 0-2.292.375-3.029.886M0 11.692C0 9.846 2.475 8 5.5 8c1.18 0 2.278.281 3.177.734A5.671 5.671 0 0 1 11.5 8c2.475 0 4.5 1.538 4.5 3.077A1.923 1.923 0 0 1 14.077 13h-3.483c-.416.604-1.113 1-1.902 1H2.308A2.308 2.308 0 0 1 0 11.692m10.991-.192h3.086c.234 0 .423-.19.423-.423c0-.103-.096-.472-.688-.89c-.554-.393-1.375-.687-2.312-.687c-.517 0-.999.09-1.42.236c.526.534.854 1.146.911 1.764M12.5 5a1 1 0 1 1-2 0a1 1 0 0 1 2 0M14 5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0"/></svg>
                <span className="font-semibold hidden md:block md:text-xl md:mx-2 text-white">About</span>
            </Link>
              <Link to={"/reservations"} className="flex flex-col md:flex-row md:items-end">
                <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 20 20" fill="none"><g fill="#fff"><path d="M9 2a1 1 0 0 0 0 2h2a1 1 0 1 0 0-2z"/><path fillRule="evenodd" clipRule="evenodd" d="M4 5a2 2 0 0 1 2-2a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm3 4a1 1 0 0 0 0 2h.01a1 1 0 1 0 0-2zm3 0a1 1 0 0 0 0 2h3a1 1 0 1 0 0-2zm-3 4a1 1 0 1 0 0 2h.01a1 1 0 1 0 0-2zm3 0a1 1 0 1 0 0 2h3a1 1 0 1 0 0-2z"/></g></svg>

                <span className="font-semibold hidden md:block md:text-xl md:mx-2 text-white">Reservations</span>
            </Link>
          </nav>

            <ScrollTop/>
            <Routes>
                  <Route path="/hotels/:id" element={ <HotelItem/>}/>
                  <Route path="/reservations/:id" element={ <HotelItem/>}/>
                  <Route path="/hotels" element={ < HotelList />}/>
                  <Route path="/about" element={ <About/>}/>
                  <Route path="/reservations" element={ <ReservationList/>}/>
                  <Route path="/" element={<HotelHome/>} />
            </Routes>
        </Router>

          <Footer/>
        </>
         )
}
