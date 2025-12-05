import { FieldValues, UseFormRegister, FieldErrors} from "react-hook-form"


type InputComponentProps = {
      labelName: string
      inputName : string,
      type : string,
      disabled: boolean,
      register : UseFormRegister<FieldValues>
      errors : FieldErrors<FieldValues>
      value? : string
}

export const InputComponent = ( {labelName, inputName, type, register, errors, disabled, value} : InputComponentProps ) => {
    
  return (
    <div className="my-2 md:items-start">
                <label htmlFor={`${inputName}`}>
                    {`${labelName } :`}
                </label>
                <br />
                <input type={`${type}`}
                       autoComplete= "off"
                        {...register(`${inputName}`, {
                          required : {value : true , message : `${labelName} required`}
                        }
                        )}
                        disabled = {disabled}
                        defaultValue={value}
                        className="rounded text-black m-1 px-2 sm:w-80 
                        md:w-96"
                />
              
                  { (errors?.[inputName]) &&  
                  <p className="text-xs text-red-600 font-bold">
                    {`${errors?.[inputName]?.message}`} !
                  </p>
                  }   
                     
    </div>
  )
}


