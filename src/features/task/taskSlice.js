import { configureStore, createSlice, nanoid } from "@reduxjs/toolkit";

export const taskSlice = createSlice({
    name: 'tasks',
    initialState: {
        items: [],
        filters: 'all'
    },
    reducers: {
        addTask: {
            reducer: (state, action) => {
                state.items.push(action.payload)
            },
            prepare: (text) => {
                return{
                    payload: {
                        id: nanoid(),
                        text,
                        completed: false
                    }
                }
            }
        },
        toggleTask: (state, action) => {
            const task = state.items.find(t => t.id === action.payload)
            if (task) task.completed = !task.completed
        },
        deleteTask: (state, action) => {
            state.items = state.items.filter(t => t.id !== action.payload) // it give true data, suppose 1 !== 1 - it is false, so 1 will not return, it will be filtered out
        },
        setFilter: (state, action) => {
            state.filters = action.payload
        }
    }
})

export const { addTask, deleteTask, toggleTask, setFilter } = taskSlice.actions
export default taskSlice.reducer



