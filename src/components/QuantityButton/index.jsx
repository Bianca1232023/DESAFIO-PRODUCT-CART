import React from 'react'
import {IncrementIcon , DecrementIcon} from '../Icons/'
import './styles.css'

const QuantityButton = (props) => {

  const { onClickIncrement , onClickDecrement , quantity} = props;

  return (
    <div className='QuantityButton-Container'>
        <button className='QuantityButton' onClick={onClickDecrement}>
          <DecrementIcon />
        </button>
        <span className='quantity-value'>{quantity || 1}</span>
        <button className='QuantityButton' onClick={onClickIncrement}>
          <IncrementIcon />
        </button>
    </div>
  )
}

export default QuantityButton