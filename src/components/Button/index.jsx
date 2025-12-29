import React from 'react'
import './styles.css'
import { Cart } from '../Icons'

const Button = (props) => {

  const {onclick , text} = props;

  return (
    <button className='buttonClick' onClick={() => onclick()}>
      <Cart/>{text}
    </button>
  )
}

export default Button