import { useState, useRef } from 'react'
import DisplayTaskList from './TaskList.tsx'
// In this assignment, you will build a simple **Task Board** using React.

// **Functional Requirements:**

// **1. Add Task**

// Create a form to add a new task:

// - **Title**: required
// - **Status:** todo/in-progress/done

// 👉 On submit:

// - Add the task to the list
// - Reset/clear the form

export default function Form(props: any) {
    const [formData, setFormData] = useState('');
    
    function handleChange(event: any) {
        setFormData(event.target.value);
    }
    
    function handleSubmit(event: any) {
        event.preventDefault();
        props.addTask(formData);
        setFormData('');
    }
    return (
        <form className='addTask' onSubmit={handleSubmit}>
            <h2 className='label-wrapper'>
                <label htmlFor='new-todo-input' className='label__lg'>
                    Let's get things done!
                </label>
            </h2>
            <input 
                type='text' 
                id='todo-title' 
                className='input input__lg'
                name='text'
                autoComplete='off' 
                value={formData}
                onChange={handleChange}
            />


            <button className='btn btn__primary btn__lg' type='submit'>
                Add task
            </button>
        </form>
    )
}