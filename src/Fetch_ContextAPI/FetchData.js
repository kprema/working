import React, { useEffect } from 'react';
import { useListContext } from './ListContext';

export default function FetchData() {
  const { list, setList } = useListContext();

  useEffect(() => {
    async function fetchData() {
      await fetch('https://jsonplaceholder.typicode.com/todos')
        .then((data) => data.json())
        .then((res) => {
          setList(res);
        });
    }
    fetchData();
  }, []);

  return (
    <ul>
      {list &&
        list.map((d, index) => {
          return <li key={index}>{d.title}</li>;
        })}
    </ul>
  );
}
