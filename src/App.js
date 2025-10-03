import { Provider } from 'react-redux';
import './App.css';
import Body from './components/Body';
import Head from './components/Head';
import store from './utils/store';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainContainer from './components/MainContainer';
import WatchPage from './components/WatchPage';
import SearchResultList from './components/SearchList';
import Demo from './components/Demo';
import Demo2 from './components/Demo2';
const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <Body />,
    children: [
      {
        path: '/',
        element: <MainContainer />,
      },
      {
        path: 'watch',
        element: <WatchPage />,
      },
      { path: 'results', element: <SearchResultList /> },
      {
        path: 'demo',
        element: (
          <>
            <Demo /> <Demo2 />
          </>
        ),
      },
    ],
  },
]);
function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <Head />
        <RouterProvider router={appRouter} />

        {/*
      *Head
      *body
      *Sidebar
        MenuItems
      *MainContainer
        ButtonsList
        VideoContainer
          VideoCard
      *
      */}
      </div>
    </Provider>
  );
}

export default App;
