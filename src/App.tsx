import { Routes, Route } from 'react-router-dom'
import { RootLayout } from '@/layouts'
import { Home, About } from '@/pages'

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  )
}

export default App
