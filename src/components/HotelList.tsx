import { useGlobalContext } from "../hooks/useGlobalContext";
import { HotelListItem } from "./HotelListItem";
import { useHotelsData } from "../hooks/useHotelsData";
import { Title } from "./Title";

export const HotelList = () => {
    const { contextState } = useGlobalContext();
    const { hotels } = contextState;
    useHotelsData();

if ( hotels.length === 0 ) {
        return (
            <Title text="Unespected ERROR!"/>
        )
    }

    if ( !hotels ) {
        return (
            <Title text="Loading HOTELS DATA"/>
        )
    }

    return(
        <section className="md:max-w-4xl md:justify-self-center">
            <Title text="Hotel List"/>
            <ul className="flex flex-wrap justify-self-center justify-center">
                {
                    hotels.map(hotel => 
                    < HotelListItem 
                            key={ hotel.id }
                            hotel={ hotel } />
                    )
                }
            </ul>
        </section>
    )
    }

