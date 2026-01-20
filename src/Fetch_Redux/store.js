import {
  legacy_createStore as createStore,
  compose,
  applyMiddleware,
  combineReducers,
} from 'redux';
import thunk from 'redux-thunk';
import { fetchReducer } from './FetchReducer';

const initialState = { items: 'kkkk' };

const composeEnhancers =
  (typeof window !== 'undefined' &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  compose;

const store = createStore(
  combineReducers({ items: fetchReducer }),
  initialState,
  composeEnhancers(applyMiddleware(thunk))
);

export default store;
