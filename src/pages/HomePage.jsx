import { useNavigate } from "react-router-dom"

import Header from "../components/header/Header"

const HomePage = () => {
    const navigate = useNavigate()

    return (
        <div>
            <Header />
            TEST HOME PAGE
        </div>        
    )
}

export default HomePage