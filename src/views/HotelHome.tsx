import { Slide } from "../components/Slide";
import { Title } from "../components/Title";
import { ListItem } from "../components/ListItem";
import searchLogo from "../assets/media/home-icons/search.png";
import starLogo from "../assets/media/home-icons/star.png";
import airplaneLogo from "../assets/media/home-icons/airplane.png";
import checkLogo from "../assets/media/home-icons/check.png";

export const HotelHome = () => {

  return (
    <section className="md:max-w-3xl md:justify-self-center mt-8">
        <Title text="Find your perfect stay anywhere, anytime!"/>
      
        <Slide>
        </Slide>
        <p className="m-4">
          Welcome to Hotelo, your trusted travel partner for finding and booking the best hotels around the world. Whether you're planning a weekend getaway, a business trip, or a dream vacation, we make 
          it easy to discover accommodations that match your style, needs, and budget.
       </p>

        <ListItem logo={searchLogo} title="Search. Compare. Book."
        text="Use our powerful search engine to browse thousands of hotels by location, rating, price, and amenities.
         Compare options side-by-side and book instantly-all in one place." />
        <ListItem logo={starLogo}  title="Join & Save More"
        text="Sign up for free to unlock exclusive member-only discounts, special offers, and early access to flash deals."/> 
        <ListItem logo={airplaneLogo}  title="Plan More Than Just a Stay"
        text="Need more than a hotel? We also help you find flights, airport transfers, and local experiences to make your trip truly unforgettable." />
        <ListItem logo={checkLogo} title="Start Your Journey Today"
        text="Find your next hotel now and travel the world with confidence. Your adventure starts here. " />
        <p className="mt-4">
          We believe booking your stay should be fast, secure, and stress-free. That’s why we offer instant confirmations, transparent pricing, and no hidden fees. You can compare deals, filter results by location or amenities, and reserve your ideal stay in just a few clicks.
          Wherever your journey takes you, we’re here to make every trip unforgettable. Start exploring popular destinations, discover exclusive offers, and find inspiration for your next adventure.  
        </p>    
    </section>
  )
}


