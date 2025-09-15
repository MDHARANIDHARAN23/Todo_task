import { BrowserRouter,Link,Routes,Route } from 'react-router-dom'
import Add from './Components/Add'
import LocalStoragedemo from './Components/LocalStoragedemo'
import './App.css'
import { useState } from 'react'

function App() { 
  const [task, setTask] =useState([]);

  return (
    <div>
      <BrowserRouter>
      <Link to="/home">Task || </Link>
      <Link to="/task list">List Task </Link>

      <Routes>
        <Route path='/home' element={<Add  task={task} setTask={setTask}/>}/>
        <Route path='/task list' element={<LocalStoragedemo />}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
