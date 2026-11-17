import React, { useState, useEffect } from 'react'
import { mainAPI } from '../services'
import { CharacterCard } from '../components/CharacterCard'

export const HomePage = () => {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    mainAPI.getAllCharacter()
      .then((response) => {
        setData(response?.data);
      })
  }, [])

  return (
    <div>
      {data?.results?.map((el) => (
        <CharacterCard el={el}/>
      ))}
    </div>
  )
}
