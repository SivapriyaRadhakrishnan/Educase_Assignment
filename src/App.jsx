import { Suspense } from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import PhoneContainer from './components/Layout/PhoneContainer'

function App() {
  return (
    <BrowserRouter>
      <PhoneContainer>
        <Suspense fallback={<div aria-label="Loading page" />}>
          <AppRoutes />
        </Suspense>
      </PhoneContainer>
    </BrowserRouter>
  )
}

export default App
