import { Provider } from "jotai"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import List from "./page/list.page";

const App = () => {
    return (
        <Provider>
            <BrowserRouter>
            </BrowserRouter>
        </Provider>
    )
}

export default App;