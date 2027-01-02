import { userService } from '../../services/user.service.js'
import { store } from '../store.js'
import { SET_USER } from '../store.js'

export function login(credentials) {

    return userService.login(credentials)
        .then((loggedinUser) => {
            store.dispatch({ type: SET_USER, loggedinUser })
        })
        .catch(err => {
            console.log('Cannot login', err)
            throw err
        })

}

export function signup(credentials) {

    return userService.signup(credentials)
        .then((loggedinUser) => {
            store.dispatch({ type: SET_USER, loggedinUser })
        })
        .catch(err => {
            console.log('Cannot signup', err)
            throw err
        })

}

export function logout() {

    return userService.logout()
        .then(() => {
            store.dispatch({ type: SET_USER, loggedinUser: null })
        })
        .catch(err => {
            console.log('Cannot logout', err)
            throw err
        })

}

export function updateBalance(diff) {
    return userService.updateBalance(diff)
        .then(loggedinUser => {
            store.dispatch({ type: SET_USER, loggedinUser })
        })
}

export function updateActivities(txt) {
    return userService.addActivity(txt)
        .then(loggedinUser => {
            store.dispatch({ type: SET_USER, loggedinUser })
        })
}

export function updateUser(userToUpdate) {
    return userService.updateUser(userToUpdate)
        .then(loggedinUser => {
            store.dispatch({ type: SET_USER, loggedinUser })
        })
        .catch(err => {
            console.error('Failed to update user', err)
            throw err
        })
}