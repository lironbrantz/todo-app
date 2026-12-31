import { RootCmp } from './RootCmp.jsx'
import { store } from './store/store.js'

const { Provider } = ReactRedux

const elContainer = document.getElementById('root')
const root = ReactDOM.createRoot(elContainer)

root.render(
    <Provider store={store}>
        <RootCmp />
    </Provider>
)