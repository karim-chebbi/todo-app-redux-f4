import { ADD_TASK, DELETE_TASK, DONE_TASK, EDIT_TASK } from "./actionTypes"


const initialState = {
    todos: [
        {
            id: Math.random(),
            title: "Learn React",
            description: "Learn React and Redux",
            isDone: false
        },
        {
            id: Math.random(),
            title: "Learn Redux",
            description: "Learn Redux and React",
            isDone: true
        },
        {
            id: Math.random(),
            title: "9 PM",
            description: "Go to bed",
            isDone: false
        }
    ]
}

const todoReducer = (state=initialState, {type, payload}) => {
    switch (type) {
        case DONE_TASK:
            return {
                ...state, todos: state.todos.map(todo => todo.id === payload ? {...todo, isDone: !todo.isDone} : todo)
            }
    
        case DELETE_TASK:
            return {
                ...state, todos: state.todos.filter(todo=> todo.id !== payload)
            }

        case ADD_TASK:
            return {...state, todos: [payload, ...state.todos]}

        case EDIT_TASK:
            return {
                ...state,
                todos: state.todos.map(todo=> todo.id === payload.id ? {...todo, title: payload.newData.title, description: payload.newData.description} : todo)
            }

        default:
            return state
    }
}

export default todoReducer