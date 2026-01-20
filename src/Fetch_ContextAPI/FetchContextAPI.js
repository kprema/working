import FetchData from './FetchData';
import { ListProvider } from './ListContext';
import ShowData from './ShowData';

export default function FetchContextAPI() {
  return (
    <div>
      <ListProvider>
        <div style={{ width: '20%', float: 'left', backgroundColor: 'red' }}>
          <ShowData />
        </div>

        <div style={{ width: '80%', float: 'left', backgroundColor: 'cyan' }}>
          <FetchData />
        </div>
      </ListProvider>
    </div>
  );
}
