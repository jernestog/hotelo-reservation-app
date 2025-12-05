
type MediaImageProp = {
    src : string
}

export const MediaImage = ({ src } : MediaImageProp) => {
  return (
        
        <img src={`${ src }`} alt="social media img"
        className="w-12 h-12 hover:scale-125 duration-75 ease-in 
                    "/>

  )}
