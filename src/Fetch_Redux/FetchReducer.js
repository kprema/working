import { FETCH_ITEMS } from './FetchAction';

const initialState = ['one'];

export const fetchReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_ITEMS:
      return {
        items: action.payload,
      };
    default:
      return state;
  }
};
