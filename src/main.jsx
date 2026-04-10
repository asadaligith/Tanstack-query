import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { QueryClient , QueryClientProvider} from '@tanstack/react-query'
import { BrowserRouter,  Routes, Route } from "react-router";
import Productpage from './pages/Productpage.jsx'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
      <Routes>
       <Route path="/" element={<App />} />
       <Route path="/productpage" element={<Productpage />} />
      </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
)
