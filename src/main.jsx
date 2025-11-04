import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import { App } from './App.jsx'
import DashboardComponent from './DashboardComponent.jsx'
import NewComponent from './NewComponent.jsx'
import JSXBasics from './JSXBasics.jsx'
import React from 'react';
import LaptopFunction from './LaptopFunction.jsx'
import UniversityClassComp from './UniversityClassComp.jsx'
import StudentFunction from './StudentFunction.jsx'
import CSSExternal from './CSSExternal.jsx'
import CSSInline from './CSSInline.jsx'
import CSSModule from './CSSModule.jsx'
import TailwindExample from './TailwindExample.jsx'
import EventHandling from './EventHandling.jsx'
import EventHandling1 from './EventHandling1.jsx'
import LaptopComponent from './LaptopComponent.jsx'

const firstElt = <h2>This is my new element</h2>

function Laptop() {

  return(
    <div><h3>This is laptop function</h3></div>
  )
  
}

function Box(){
  return(
    <div>
      <h2>This is box component</h2>
      <Laptop/>
      <Laptop />

    </div>
  )
}

class University extends React.Component{

  render(){
    return(
      <div>
        <h1>This is university class component</h1>
      </div>
    )
  }
}

class Student extends React.Component{
  render(){
    return(
      <div>
        <h2>This is Student Class Component</h2>
        <University />
        <University />
      </div>
    )
  }
}


let modelno = 123;
let config = {
  ram : 16,
  ssd : 512
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App />
    {firstElt} */}
    {/* <DashboardComponent /> */}
    {/* <LaptopFunction brand = "Dell" color = "Grey" year = {2025} model= {modelno} con = {config}/> */}
    {/* <LaptopFunction brand = "HP" color = "Silver" /> */}
    {/* <NewComponent />
    <JSXBasics />
    < Box />
    <Student /> */}
    {/* <UniversityClassComp name = "LPU"/> */}
    {/* <StudentFunction name1 = "Aman" state="Punjab" age={20} course="ReactJS"/> */}
      {/* <CSSInline />
      <CSSExternal />
      <CSSModule /> */}

      {/* <TailwindExample /> */}
      {/* <EventHandling /> */}
      {/* <EventHandling1/> */}
      {/* <LaptopComponent /> */}
      <TailwindExample />
  
  </StrictMode>,
)
