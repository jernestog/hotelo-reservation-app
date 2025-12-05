
type buttonProps = {
    type: "button" | "submit",
    text : string
    className? : string
    onClick ? : () => void
    disabled ? : boolean
}

export const Button = (props : buttonProps) => {
    const { type, text, className, disabled, onClick } = props;
  
  return (
    <button 
        type={ type }
        className={`min-w-60 py-1.5 px-8 my-4 rounded font-bold
                    bg-gradient-to-r from-indigo-700 to-blue-500
                    hover:from-blue-500 hover:to-orange-400 text-white
                    ${ className }`}
        disabled = {disabled}
        onClick={onClick}
        >
         { text }

    </button>
  )
}


