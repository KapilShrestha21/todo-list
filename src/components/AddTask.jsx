import { useState } from "react"
import './task.css'
import { useDispatch } from "react-redux"
import { addTask } from '../features/task/taskSlice'

const AddTask = () => {

    const [text, setText] = useState('')
    const dispatch = useDispatch();
    const handleSubmit = (e) => {
        e.preventDefault()  //stop page reload
        dispatch(addTask(text))
        setText("");
    }

    return(
        <form onSubmit={handleSubmit} className="form">
            <input
            placeholder="Add a list"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="input text-white border-[0.5px]"
            />
            <button type="submit" className="button">Add</button>
        </form>
    )
}

export default AddTask