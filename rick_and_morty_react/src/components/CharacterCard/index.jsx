import React from 'react'
import s from './style.module.scss'

export const CharacterCard = () => {
  return (
    <div>
        <img src={el?.image} alt="" />
        <h4>{el?.name}</h4>
    </div>
  )
}
