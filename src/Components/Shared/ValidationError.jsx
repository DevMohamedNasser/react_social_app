import React from 'react'

export default function ValidationError(props) {
  return ( <p className="text-red-500">{props.error}</p>
  )
}
