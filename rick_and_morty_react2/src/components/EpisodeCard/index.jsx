import React from 'react';
import s from './style.module.scss';

export const EpisodeCard = ({ episode }) => {
  return (
    <div className={s.card}>
      <h4 className={s.title}>{episode?.name}</h4>

      <div className={s.details}>
        <p>Код: {episode?.episode}</p>
        <p>Дата выхода: {episode?.air_date}</p>
      </div>
    </div>
  );
};