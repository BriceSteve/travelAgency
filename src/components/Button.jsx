import React from 'react'

export default function Button(props) {
  const style = {padding:"10px 5px", fontSize: "17px", borderRadius: "5px", cursor:"pointer"};
  
  return (
    <div>
      <button onClick={props.onClick} style={style}>{props.children}</button>
    </div>
  )
}
