// import { Provider } from 'react-redux';
import './App.css';
// import Interview from './Interview';
// import ParentToChild from './ParentToChild';
import ChildToParent from './ChildToParent';

// import LSP from './SOLID/LSP';
// import ShowDataFromRedux from './Fetch_Redux/ShowDataFromRedux';
// import store from './Fetch_Redux/store';
// import FetchContextAPI from './Fetch_ContextAPI/FetchContextAPI';
// import Search from './Search';
// import JSCharOccurence from './JSCharOccurence.js';

// import Router from './TODO_RTL/Router';
// import { RouterProvider } from 'react-router-dom';
// import { Provider } from 'react-redux';
// import { configureStore } from '@reduxjs/toolkit';
// import UserReducer from './TODO_RTL/UserReducer';
// import datafetchSlice from './FetchDataRTL'

// import TodoList from './TodoList/index.jsx';

// import HashRouterComponent from './HashRouter';
// import store from './HashRouter/store';

// import RBAC from './RBAC';

// import UseTransitionHook from './UseTransitionHook';

// import SRP from './SOLID/SRP'

// import PromiseBWComponents from './PromiseBWComponents';

// import { QueryClient, QueryClientProvider } from 'react-query';
// import FetchAxiosReactQuery from './FetchAxiosReactQuery';

// import FormHandling from './FormHandling';

// const queryClient = new QueryClient();

// import FetchDataRTL from './FetchDataRTL'
// import { Provider } from 'react-redux';
// import NestedRouting from './NestedRouting';
// import Hackerrank from './Hackerrank'
// import PublicSapient from './PublicSapient';
// import PublicSapient from './SelectBox';
// import USBInterview from './USBInterview';

function App() {
  // const store = configureStore({
  //   reducer: {
  //     // users: UserReducer,
  //     data: datafetchSlice
  //   },
  // });

  return (
    <div className="App">
      {/* <ParentToChild /> */}
      {<ChildToParent />}
      {/* <Provider store={store}>{<ShowDataFromRedux />}</Provider> */}
      {/* <FetchContextAPI /> */}
      {/* <Search /> */}
      {/* {<JSCharOccurence />} */}

      {/* <Provider store={store}> */}
      {/* <RouterProvider router={Router} /> */}
      {/* </Provider> */}

      {/* <TodoList /> */}

      {/* <Provider store={store}>
        <HashRouterComponent />
      </Provider> */}

      {/* <UseTransitionHook /> */}

      {/* <RBAC /> */}

      {/* <LSP /> */}.

      {/* <SRP /> */}

      {/* <PromiseBWComponents />  needs to complete*/} 

      {/* <QueryClientProvider client={queryClient}> */}
        {/* <FetchAxiosReactQuery /> */}
      {/* </QueryClientProvider> */}

      {/* <FormHandling /> */}
      
      {/* <Provider store={store}>
        <FetchDataRTL />
      </Provider> */}
      {/* <NestedRouting/> */}
  
      {/* <Interview /> */}
      {/* <Hackerrank /> */}
      {/* <PublicSapient /> */}
      {/* <SelectBox /> */} 
      {/* <USBInterview /> */}
      
    </div>
  );
}

export default App;
