import { createContext, useContext, useState } from 'react';

const ListContext = createContext();
const { Provider } = ListContext;

const ListProvider = (props) => {
  const { children } = props;
  const [list, setList] = useState(null);

  return <Provider value={{ list, setList }}>{children}</Provider>;
};

const useListContext = () => useContext(ListContext);

export { ListContext, ListProvider, useListContext };
