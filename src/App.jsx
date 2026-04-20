import { useState } from 'react'
import { nanoid } from "nanoid";
import './App.css'
import Form from './Form.tsx'
import DisplayTaskList from './TaskList.tsx'
import FilterSearch from './FilterSearch.tsx'

function App(props) {
  const [tasks, setTasks] = useState(props.tasks);

  function addTask(name) {
    const newTask = { id: `todo-${nanoid()}`, name, completed: false };
    setTasks([...tasks, newTask]);
  }

  function toggleTaskCompleted(id) {
    const updatedTasks = tasks.map((task) => {
      if (id === task.id) {
        return {...task, completed: !task.completed };
      }
      return task;
    })
    setTasks(updatedTasks);
  }

  function deleteTask(id) {
    const remainingTasks = tasks.filter((task) => id !== task.id);
    setTasks(remainingTasks);
  }

  const taskList = tasks?.map((task) => (
    <DisplayTaskList 
      id={task.id} 
      name={task.name} 
      completed={task.completed}
      key={task.id}
      toggleTaskCompleted={toggleTaskCompleted}
      deleteTask={deleteTask}
    />
  ));

  const taskNoun = taskList?.length !== 1 ? 'tasks' : 'task';
  const headingText = `${taskList.length} ${taskNoun} remaining`;

  return (
    <>
      <div className='todoapp stack-large'>
        <h1>Task board</h1>
        <Form addTask={addTask}/>
        <div className='filters btn-group stack-exception'>
          <FilterSearch />
          <FilterSearch />
          <FilterSearch />
        </div>
        
        <h2 id='list-heading'>{headingText}</h2>
        <ul 
          role='list'
          className='todo=list stack-large stack-exception'
          aria-labelledby='list-heading'>
          
          {taskList}
        </ul>
        

      </div>

    </>
  )

  
}

export default App
