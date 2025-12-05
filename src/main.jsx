import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './component/Store.jsx'
import { Provider } from 'react-redux'
import { SnackbarProvider } from "notistack";

createRoot(document.getElementById('root')).render(
<Provider store={store}>
    <SnackbarProvider
      maxSnack={3}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      autoHideDuration={2000}
    >
     <StrictMode>
        <App />
     </StrictMode>
      
    
    </SnackbarProvider>
  </Provider>
)
