import { MediaImage } from "./MediaImage";
import hoteloLogo from "../assets/media/hotelo.png"
import fbLogo from "../assets/media/icon-fb.png";
import igLogo from "../assets/media/icon-ig.png";
import twLogo from "../assets/media/icon-tw.png";
import lkLogo from "../assets/media/icon-lk.png";

export const Footer = () => {
  return (
    <section className="pt-20">
      <div className="flex justify-around justify-self-center mb-8 w-4/5 lg:w-4/6 ">
        <MediaImage src={fbLogo}/>
        <MediaImage src={igLogo}/>
        <MediaImage src={twLogo}/>
        <MediaImage src={lkLogo}/>
      </div>

      <div className="bg-indigo-800">
      <div className="flex flex-col items-center pt-4
                      sm:flex-row sm:justify-around lg:justify-between  sm:items-center">
        <ul className="flex flex-col lg:w-2/4 lg:flex-row lg:justify-around text-white">
          <li><span className="font-semibold cursor-pointer">Privacy Policy</span></li>
          <li><span className="font-semibold">Terms of serives</span></li>
          <li><span className="font-semibold">License Agreement</span></li>
        </ul>
        <img src={hoteloLogo} alt=""  className="h-32 max-w-60"/>
      </div>
       <span className="text-sm block text-center justify-self-center pb-10">
          <strong> Hotelo </strong>
          "Copyright © 2025 - All rights reserved"
      </span>
      </div>
      
    </section >
      
  )
}

