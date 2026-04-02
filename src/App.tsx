import { Routes, Route } from 'react-router-dom'
import { Box } from '@chakra-ui/react'
import Home from '../src/pages/Home'
import Profile from '../src/pages/Profile'
import NotFound from '../src/pages/NotFound'
import Header from '../src/components/common/Header'

function App() {
  return (
      <Box minH="100vh" bg="#1A1A1A"> 
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile/:username" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Box>
  )
}

export default App