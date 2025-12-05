type TitleProps = {
  text : string
}

export const Title = ({text } : TitleProps) => {
  return (
     <h1 className="font-bold text-xl my-3 mx-2 text-sky-700">
        { text }
     </h1>
  )
}


