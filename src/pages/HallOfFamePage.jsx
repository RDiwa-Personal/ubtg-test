import { useNavigate } from "react-router-dom"

import Header from "../components/header/Header"

const HallOfFamePage = () => {
    const navigate = useNavigate()

    return (
        <div>
            <Header />
            TEST HOF PAGE
        </div>        
    )
}

export default HallOfFamePage