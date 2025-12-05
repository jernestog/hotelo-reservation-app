import { useState } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { useGlobalContext } from "../hooks/useGlobalContext";
import { Reservation, Hotel } from "../interfaces/interfaces";

import { InputComponent } from "./InputComponent";
import { Button } from "./Button";
import { Notification } from "./Notification";

type FormProps = 
  |  { formType: 'createReservation', item : Hotel}
  |  { formType: 'updateReservation', item : Reservation}


export const ReservationForm = ({formType, item} : FormProps) => {

  const { register, handleSubmit, formState:{errors}, reset} = useForm();
  const { dispatch } = useGlobalContext();
  const [ show , setShow] = useState(false);

  const onSubmit = (data: FieldValues) => {
    const newReservation : Reservation = {
      id : (formType == 'createReservation' ? crypto.randomUUID() : item.id ), 
      clientName : data.name,
      clientMail : data.email,
      hotel      : (formType == 'createReservation' ? item.name : item.hotel),
      initialDate : data.reserveDate,
      endDate : data.endDate,
    }

    if (formType ==="createReservation"){
          dispatch({ type : 'addReservation', payload : newReservation });
    }else if(formType === "updateReservation"){
          dispatch({ type : 'updateReservation', payload : {id : newReservation.id , reservation : newReservation} });
    }
    
    dispatch({type : "saveData"});
    setShow(true)
    reset()
  }

  return (
    <>
      {
        show && (
          <Notification title="Success" text={formType == "createReservation" ? 'Added' : 'Updated'} show={show}
          url={formType == "createReservation" ? 'hotels' : 'reservations'} closeModal={() => setShow(false)}/>
        )
      }

      <form className="h-screen flex flex-col 
            m-8 items-left md:items-center"
            onSubmit={ handleSubmit(onSubmit)}>
          
           <h1 className="text-lg font-semibold text-center"> 
              Reservation for : {`${formType=="createReservation" ? `${item.name}` : `${item.hotel}`} `}
           </h1>

          <InputComponent labelName="Name" inputName="name" type="text" register={register} errors={errors} 
                          disabled={show} value={`${formType=="createReservation" ? '' : item.clientName}`}/>
          <InputComponent labelName="Email" inputName="email" type="email" register={register} errors={errors}
                          disabled={show} value={`${formType=="createReservation" ? '' : item.clientMail}`}/>
          <InputComponent labelName="Reserve Date" inputName="reserveDate" type="date" register={register} errors={errors}
                          disabled={show} value={`${formType=="createReservation" ? '' : item.initialDate}`}/>       
          <InputComponent labelName="Reserve Until" inputName="endDate" type="date" register={register} errors={errors}
                          disabled={show} value={`${formType=="createReservation" ? '' : item.endDate}`}/>     
          
        <div className="my-6">
          <Button type="submit" text={`${formType=="createReservation" ? 'Reserve' : 'Update'}`} disabled={show}>
          </Button>
        </div>
      </form>
      </>
  )
}

