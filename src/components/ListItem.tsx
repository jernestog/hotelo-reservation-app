type HomeItemProps = {
    logo : string,
    title : string,
    text : string
}

export const ListItem = ({logo, title, text}: HomeItemProps) => {
  return (
    <div className="bg-indigo-300 p-4 m-2 my-8 rounded-md">
        <span className="font-semibold flex">
            <img src={`${ logo }`} alt="" className="h-6 mr-4"/>
            { title }
        </span>
        <br />
        <p>
            { text }
        </p>
    </div>
  )
}

