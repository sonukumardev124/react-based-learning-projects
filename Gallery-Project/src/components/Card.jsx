import React from 'react'

const Card = (props) => {
    console.log(props);
    
  return (
    <div>
       <a href={props.elem.url} target="_blank" rel="noreferrer">
            <div className="h-44 w-48 rounded-xl overflow-hidden bg-white">
              <img className="h-full w-full object-cover" src={props.elem.download_url} alt={props.elem.author} />
            </div>
            <h2 className="font-bold text-lg text-gray-400 m-2">
              {props.elem.author}
            </h2>
          </a>
    </div>
  )
}

export default Card
