export const FETCH_ITEMS = 'FETCH_ITEMS';

export const fetchAction = () => async (dispatch) => {
  const data = await fetch('https://jsonplaceholder.typicode.com/todos').then(
    (res) => res.json()
  );
  console.log(data);
  dispatch({
    type: FETCH_ITEMS,
    payload: data,
  });
};
