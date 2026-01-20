import React from 'react';
import { useListContext } from './ListContext';

export default function ShowData() {
  const { list } = useListContext();
  return (
    <ul>
      {list &&
        list.map((d, index) => {
          return <li key={index}>{d.id}</li>;
        })}
    </ul>
  );
}
