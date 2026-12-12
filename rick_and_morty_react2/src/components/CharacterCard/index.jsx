import React from 'react';
import s from './style.module.scss';

export const CharacterCard = ({ el }) => {
  return (
    <div className={s.card}>
      <div className={s.inner}>
        <div className={s.front}>
          <img src={el?.image} alt={el?.name || ''} />
          <h4>{el?.name}</h4>
        </div>

        <div className={s.back}>
          <h4>{el?.name}</h4>
          <p>ID: {el?.id}</p>
          <p>Статус: {el?.status}</p>
          <p>Вид: {el?.species}</p>
          <p>Пол: {el?.gender}</p>
          <p>Локация: {el?.origin?.name}</p>
        </div>
      </div>
    </div>
  );
};