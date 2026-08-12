
import './App.css'
import './components/contents/Strength.css'
import './components/header/Navigation.css'
import './components/contents/Profile.css'
import './components/contents/Projects.css'
import './components/contents/Skills.css'
import './components/contents/ToolSet.css'
import './components/footer/Contacts.css'
import Contacts from './components/footer/Contacts';
import Navigation from './components/header/Navigation';
import Profile from './components/contents/Profile';
import { Strengths } from './components/contents/Strengths';
import Projects from './components/contents/Projects';
import Skills from './components/contents/Skills';
import ToolSet from './components/contents/ToolSet';
import Resume from './components/contents/Resume';
import ProjectDetails from './components/contents/ProjectDetails';
import {  Routes, Route } from "react-router-dom";
import { SpeedInsights } from '@vercel/speed-insights/react';



function App() {
  return(
    <>
     

    <Routes>
        <Route path="/" 
        element={
          <>
            <Navigation />
            <Profile />
            <Strengths />
            <Projects />
            <Skills />
            <ToolSet />
            <Contacts />
          </>
        } />

        <Route path="/resume" element={<Resume />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />

    </Routes>
    
    <SpeedInsights />

     
    
     

      
    </>
  );
}

export default App
