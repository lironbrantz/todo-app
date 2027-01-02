import { todoService } from '../../services/todo.service.js'
import { store } from '../store.js'
import { SET_TODOS, REMOVE_TODO, UPDATE_TODO, ADD_TODO, SET_IS_LOADING } from '../store.js'
import { updateActivities } from './user.actions.js'

export function loadTodos(filterBy) {
    store.dispatch({ type: SET_IS_LOADING, isLoading: true })

    return todoService.query(filterBy)
        .then(todos => {
            store.dispatch({ type: SET_TODOS, todos })
        })
        .catch(err => {
            console.log('Cannot load todos', err)
            throw err
        })
        .finally(() => {
            store.dispatch({ type: SET_IS_LOADING, isLoading: false })
        })
}

export function removeTodo(todoId) {
    const todo = store.getState().todos.find(todo => todo._id === todoId)

    return todoService.remove(todoId)
        .then(() => {
            store.dispatch({ type: REMOVE_TODO, todoId })

            if (!store.getState().loggedinUser) return

            return updateActivities('Removed a Todo: ' + todo.txt)
        })
        .catch(err => {
            console.error('Failed to remove todo', err)
            throw err
        })
}

export function saveTodo(todoToSave) {
    const type = (todoToSave._id) ? UPDATE_TODO : ADD_TODO

    return todoService.save(todoToSave)
        .then(savedTodo => {
            store.dispatch({ type, todo: savedTodo })

            if (!store.getState().loggedinUser) return savedTodo

            const action = type === ADD_TODO ? 'Added' : 'Updated'

            return updateActivities(`${action} a Todo: ${savedTodo.txt}`)
                .then(() => savedTodo)
        })
        .catch(err => {
            console.error('Failed to save todo', err)
            throw err
        })
}