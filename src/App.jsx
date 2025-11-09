import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Mobile from './pages/Mobile.jsx'
import Software from './pages/Software.jsx'
import Background3D from './components/Background3D.jsx'  // ✅ add
import Assistant from './components/Assistant.jsx'
import SmartContact from './components/SmartContact.jsx'
import { profile } from './profile.js'
import MobileProject from './pages/MobileProject.jsx'


export default function App() {
  return (
    <>
      {/* Render the 3D background behind everything */}
      <Background3D />

      <Routes>
        <Route path="/" element={<>
          <Home />
          <SmartContact profile={profile} />
        </>} />
        <Route path="/mobile" element={<Mobile />} />
        <Route path="/mobile/:slug" element={<MobileProject />} /> {/* ← new route */}
        <Route path="/software" element={<Software />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {/* Floating chat on every page */}
      <Assistant profile={profile} />
    </>
  )
}




      
   

