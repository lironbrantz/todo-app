const { Link, NavLink } = ReactRouterDOM
const { useSelector } = ReactRedux

import { UserMsg } from './UserMsg.jsx'
import { LoginSignup } from './LoginSignup.jsx'
import { showErrorMsg } from '../services/event-bus.service.js'
import { logout } from '../store/actions/user.actions.js'

export function AppHeader() {
    const loggedinUser = useSelector(storeState => storeState.loggedinUser)
    const prefs = loggedinUser && loggedinUser.prefs

    function onLogout() {
        logout()
            .catch(err => {
                showErrorMsg('OOPs try again')
            })
    }

    return (
        <header
            className="app-header full main-layout"
            style={prefs ? {
                color: prefs.color,
                backgroundColor: prefs.bgColor
            } : {}}
        >
            <section className="header-container">
                <h1>React Todo App</h1>

                {loggedinUser ? (
                    <section>
                        <Link to={`/user/${loggedinUser._id}`}>
                            Hello {loggedinUser.fullname}
                        </Link>
                        <p>Your balance: {loggedinUser.balance}</p>
                        <button onClick={onLogout}>Logout</button>
                    </section>
                ) : (
                    <section>
                        <LoginSignup />
                    </section>
                )}

                <nav className="app-nav">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/todo">Todos</NavLink>
                    <NavLink to="/dashboard">Dashboard</NavLink>
                </nav>
            </section>

            <UserMsg />
        </header>
    )
}