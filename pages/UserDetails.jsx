const { useState } = React
const { useSelector } = ReactRedux

import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service.js'
import { utilService } from '../services/util.service.js'
import { updateUser } from '../store/actions/user.actions.js'

export function UserDetails() {
    const loggedinUser = useSelector(storeState => storeState.loggedinUser)

const [userToEdit, setUserToEdit] = useState({
    fullname: loggedinUser ? loggedinUser.fullname : '',
    prefs: (loggedinUser && loggedinUser.prefs) || {
        color: '#000000',
        bgColor: '#ffffff'
    }
})

    function handleChange({ target }) {
        const { name: field, value } = target

        setUserToEdit(prevUser => {
            if (field === 'fullname') {
                return { ...prevUser, fullname: value }
            }

            return {
                ...prevUser,
                prefs: { ...prevUser.prefs, [field]: value }
            }
        })
    }

    function onSaveUser(ev) {
        ev.preventDefault()

        updateUser(userToEdit)
            .then(() => {
                showSuccessMsg('User updated successfully')
            })
            .catch(err => {
                console.error('Failed to update user', err)
                showErrorMsg('Cannot update user')
            })
    }

    if (!loggedinUser) return <div>No logged in user</div>

    const activities = loggedinUser.activities || []
    const { fullname, prefs } = userToEdit

    return (
        <section className="user-details">
            <h1>{loggedinUser.fullname}</h1>
            <p>Balance: {loggedinUser.balance}</p>

            <h2>Edit Profile</h2>

            <form onSubmit={onSaveUser}>
                <label htmlFor="fullname">Full name:</label>
                <input
                    id="fullname"
                    type="text"
                    name="fullname"
                    value={fullname}
                    onChange={handleChange}
                />

                <label htmlFor="color">Text color:</label>
                <input
                    id="color"
                    type="color"
                    name="color"
                    value={prefs.color}
                    onChange={handleChange}
                />

                <label htmlFor="bgColor">Background color:</label>
                <input
                    id="bgColor"
                    type="color"
                    name="bgColor"
                    value={prefs.bgColor}
                    onChange={handleChange}
                />

                <button>Save</button>
            </form>

            <h2>Activity History</h2>

            <ul>
                {activities.map(activity =>
                    <li key={activity.at}>
                        {utilService.getTimeAgo(activity.at)} - {activity.txt}
                    </li>
                )}
            </ul>
        </section>
    )
}