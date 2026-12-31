import { todoService } from '../../services/todo.service.js'
import { store } from '../store.js'
import { SET_TODOS } from '../store.js'


export function loadTodos(filterBy) {

    return todoService.query(filterBy)
        .then(todos => {
            store.dispatch({ type: SET_TODOS, todos })
        })
        .catch(err => {
            console.log('Cannot load todos', err)
            throw err
        })
}