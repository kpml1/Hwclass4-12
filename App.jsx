import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css'
import Home from './pages/Home';
import About from './pages/About';
import Page404 from './pages/Page404';
import Header from './components/Header';
import Form1 from './pages/Form1';
import HookPage from './pages/HookPage';
import ContextPage from './pages/ContextPage';
// יהיה אחראי על הסטור הגלובלי
import { AppContext } from './context/AppContext';


function App() {
  const [counter,setCounter] = useState(2)

  return (
    // value -> כל מאפיין שיהיה בתוכו
    // יהפוך להיות משתנה גלובלי שכל הקומפנינטות
    // מכירות
    <AppContext.Provider value={{
      user:"koko",
      counter,
      setCounter
      
      }}>
      <BrowserRouter>
        {/* header */}
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/form1" element={<Form1 />} />
          <Route path="/hook" element={<HookPage />} />
          <Route path="/context" element={<ContextPage />} />
          <Route path="*" element={<Page404 />} />
        </Routes>
      </BrowserRouter>
    </AppContext.Provider>
  )
}

export default App
