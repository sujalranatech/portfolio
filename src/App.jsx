import Experience from './components/sections/Experience'
import { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Services from './components/sections/Services';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';

const App = () =>{
  const [topic, setTopic] = useState('')
  return(
    <div className='min-h-screen bg-black'>
      <Navbar/>

      <main>
        <Hero/>
        <Projects/>
        <About />
        <Experience />
        <Skills />
        <Services onEnquire={setTopic} />
        <Contact topic={topic} onClear={() => setTopic('')} />
      </main>

      <Footer />
    </div>
  )
}

export default App;
