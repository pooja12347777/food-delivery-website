import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { store } from "./redux/store.jsx";
import { Provider } from "react-redux";
import UserContextProvider from './context/UserContext.jsx'
import { ToastContainer } from 'react-toastify';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>

  
  <UserContextProvider>
<App />
<ToastContainer/>
  </UserContextProvider>
  </Provider>
    
  
)
