import { useNavigate } from "react-router-dom"

import Header from "../components/header/Header"

const SchedulePage = () => {
    const navigate = useNavigate()

    return (
        <div>
            <Header />
            TEST SCHEDULE PAGE
        </div>        
    )
}

export default SchedulePage