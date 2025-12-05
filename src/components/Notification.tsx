import { Link } from "react-router-dom";
import { Button } from "./Button";

type NotificationProps = {
    title: string
    text : string
    show : boolean
    url : string
    closeModal :  () => void
}

export const Notification = ({title, text, show, closeModal, url} : NotificationProps) => {
    if (!show ) return null

  return <>
        <div className="w-80 absolute flex flex-col justify-self-center
                        items-center pt-4 md:w-4/12 md:mx-24 md:justify-self-end 
                        md:items-start bg-emerald-300 md:p-4">
                <strong className="text-green-800 ">
                    {title}
                </strong>
                <span className="">
                    Reservation { text }!
                </span>
                <Link to={`/${url}`}>
                    <Button text="Accept" type="button"
                            onClick= { closeModal }
                            />
                </Link>
        </div>
    </>
    
    
}

