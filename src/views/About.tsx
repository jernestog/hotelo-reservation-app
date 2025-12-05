import { Link } from "react-router-dom";
import { Title } from "../components/Title";
import peopleIMG from "../assets/media/people.png";
import backgroundIMG from "../assets/media/background.jpg";

export const About = () => {

  return (
    <section className="mx-3 flex flex-col sm:px-16 
             md:max-w-3xl md:justify-self-center">
        <Title text="Meet us"/>
        <p>We're passionate about connecting travelers with the perfect hotel stays tailored to their needs. Founded with the vision of simplifying hotel bookings, we strive to offer a seamless, user-friendly experience that makes planning your trips easier and more enjoyable.</p>
          <img src={peopleIMG} alt="people travel"
                        className="w-full max-h-72 my-8 object-cover self-center
                        sm:w-2/4 sm:max-h-96 md:w-4/5 "/>
        <p className="my-2">Our team is dedicated to providing you with access to a wide range of hotels worldwide, ensuring comfort, quality, and great value for every journey – whether it's for business, leisure, or a spontaneous getaway. We believe travel opens doors to new experiences, cultures, and memories, and we're here to help you make the most of every moment.</p>
        <p>With a focus on customer satisfaction, transparency, and innovation, we aim to be your trusted partner in travel. Let us help you find the ideal hotel room for your next adventure.</p>

        <div className={`w-full h-40   flex justify-center items-center
                     bg-cover bg-center  my-10 text-white font-bold` }
                     style={{ backgroundImage: `url(${backgroundIMG})` }}
>
            <Link to={'/hotels'} className="hover:scale-105 transition-transform delay-120 ease-linear">
              <h4 className="text-2xl">Start your journey,</h4>
              <h4 className="text-2xl">Explore hotels!</h4>
            </Link>
        </div>
    </section>

  )
}


