import { useState } from 'react'
//  **3. Filter & Search**

// - Search tasks by **title.** Should support partial matching (e.g., includes)
// - Filter tasks by status: all/todo/in-progress/done

export default function FilterSearch() {
    const [search, setSearch] = useState('');
    const [displayTask, setDisplayTask] = useState('')

    return (
        <button type='button' className='btn toggle-btn' aria-pressed='true'>
            <span className='visually-hidden'>Show</span>
            <span>all</span>
            <span className='visually-hidden'> tasks</span>
        </button>
    )
}