import { useRef } from "react";
import imgCarousel1 from "../assets/media/hotel01.jpg";
import imgCarousel2 from "../assets/media/hotel02.jpg";
import imgCarousel3 from "../assets/media/hotel03.jpeg"
import imgCarousel4 from "../assets/media/hotel04.jpeg";

    type movement = "preview" | "next"

 export const Slide = ( ) => {
        const carousel = useRef<HTMLDivElement>(null);
        const changeCarousel = (mov: movement) => {
            const position = mov == "preview" ? -1 : 1 ;
            carousel.current?.scrollBy({
                left : carousel.current?.offsetWidth * position,
                behavior : "smooth"
            })

        }

    return (

    <div className="relative justify-self-center my-6 md:w-4/5">
        <div className="carousel  flex" ref={carousel}>
                <div className="carousel-item">
                    <img src={imgCarousel1} alt="Carousel Image 1"
                        className="w-full h-40 sm:h-72 object-cover"/>
                </div>
                <div className="carousel-item">
                    <img src={imgCarousel2} alt="Carousel Image 2"
                        className="w-full h-40 sm:h-72 object-cover"/>
                </div>
                <div className="carousel-item">
                    <img src={imgCarousel3} alt="Carousel Image 2"
                        className="w-full h-40 sm:h-72 bject-cover"/>
                </div>
                <div className="carousel-item">
                    <img src={imgCarousel4} alt="Carousel Image 2"
                        className="w-full h-40 sm:h-72 object-cover"/>
                </div>
        </div>

        <div className="absolute inset-y-0 left-0 flex items-center justify-start pl-4">
            <button
                className="carousel-control-prev bg-transparent border hover:bg-gray-300 text-white rounded-full p-2 focus:outline-none"
                onClick={()=> changeCarousel("preview")}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                    <path stroke-line-cap="round" stroke-line-join="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                </svg>
            </button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center justify-end pr-4">
            <button
                className="carousel-control-next bg-transparent border hover:bg-gray-300 text-white rounded-full p-2 focus:outline-none"
                onClick={()=> changeCarousel("next")}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg">
                <path stroke-line-cap="round" stroke-line-join="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
            </button>
        </div>
     </div>       
    )
    }
    
    

