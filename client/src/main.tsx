import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './index.css'
import App from './App.tsx'
import { store } from './store/store.ts'
import { Auth0Provider } from "@auth0/auth0-react";

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <StrictMode>
      <Auth0Provider
        domain="dev-1bz7mqpzjhf5qnvn.us.auth0.com"
        clientId="shHMhZAt7akXYrL9qBbqa06FSCxodh6i"
        authorizationParams={{ redirect_uri: window.location.origin }}
      >
        <App />
      </Auth0Provider>
    </StrictMode>,
  </Provider>
)
