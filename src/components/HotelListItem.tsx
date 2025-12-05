import { Hotel } from "../interfaces/interfaces"
import { Link } from "react-router-dom"
import { Button } from "./Button"

interface HotelItemListProp {
    hotel : Hotel
}

export const HotelListItem = ({ hotel } : HotelItemListProp) => {
  const {id, img, name, description, address} = hotel;

  return (
    <div className="w-64 rounded flex flex-col shadow-lg border-gradient m-4 justify-between
                    transition-transform duration-200 ease-linear  hover:scale-105" >
        <img className="w-full h-40" src={`${ img }`} alt="Hotel IMG"/>

        <div className="px-2 my-1 flex flex-col">
            <p className="text-base font-bold mb-2">
              { name }
            </p>
            <p className="text-sm mb-2">
            { description } 
            </p>
       
            <span className="text-sm text-white-700 ">
              { `${ address }` }
            </span>
  
               <Link to={`/hotels/${id}`} className="self-center ">
                  <Button type="button" text="Reserve" >
                  </Button>
               </Link>
         
        </div>
  
    </div>
  )
}

