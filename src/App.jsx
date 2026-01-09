import React from 'react'
import AddTask from './components/AddTask'
import TaskList from './components/TaskList'
import FilterTask from './components/FilterTask'
import { MeteorsDemo } from './components/MeteorsDemo'

const App = () => {
  return (
    <MeteorsDemo>
      <div className="w-full max-w-xl mx-auto p-4 bg-gray-800 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-white mb-4">My Todo List</h1>
        <AddTask />
        <FilterTask />
        <TaskList />
      </div>
    </MeteorsDemo>
  )
}

export default App