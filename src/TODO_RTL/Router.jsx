import { createBrowserRouter } from 'react-router-dom';
import Todo from './index';
import Add from './Add';
import Edit from './Edit';

const Router = createBrowserRouter([
  {
    path: '/',
    element: <Todo />,
  },
  {
    path: '/Add',
    element: <Add />,
  },
  {
    path: '/Edit/:id',
    element: <Edit />,
  },
]);

export default Router;
