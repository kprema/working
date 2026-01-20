import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { fetchAction } from './FetchAction';

const ShowDataFromRedux = (props) => {
  useEffect(() => {
    console.log('useeffect');
    props.fetchAction();
  }, []);

  // const items = useSelector((state) => state.items);
  return (
    <div>
      {console.log(props.data)}
      <ul>
        {props.data &&
          props.data.map((item) => {
            return <li key={item.id}>{item.title}</li>;
          })}
      </ul>
    </div>
  );
};

export default connect(
  (state) => ({
    data: state.items.items,
  }),
  { fetchAction }
)(ShowDataFromRedux);
