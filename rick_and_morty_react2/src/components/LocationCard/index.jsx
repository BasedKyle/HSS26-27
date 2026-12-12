import React from 'react';
import s from './style.module.scss';

export const LocationCard = ({ location }) => {
  return (
    <div className={s.card}>
      <div className={s.inner}>
        <div className={s.front}>
          <h4>{location?.name}</h4>
        </div>

        <div className={s.back}>
          <h4>{location?.name}</h4>
          <p>Тип: {location?.type}</p>
          <p>Измерение: {location?.dimension}</p>
          <p>Жителей: {location?.residents?.length ?? 0}</p>
        </div>
      </div>
    </div>
  );
};