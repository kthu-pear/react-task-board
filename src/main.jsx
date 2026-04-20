import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const DATA = [  
    { id: '1', title: 'Learn React', status: 'todo' },  
    { id: '2', title: 'Build Todo App', status: 'in-progress' },  
    { id: '3', title: 'Review PR', status: 'done' },
    
];
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App task={DATA} />
  </StrictMode>,
)
