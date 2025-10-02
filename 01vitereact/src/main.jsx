import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { Practice } from './Practices'
import App from './App.jsx'
//import Profile from "./components/Profile.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <App />
   {/* <Practice/> */}
   {/* <Profile /> */}
  </StrictMode>,
)
