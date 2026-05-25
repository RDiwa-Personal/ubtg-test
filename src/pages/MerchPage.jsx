import { useNavigate } from "react-router-dom"

import Header from "../components/header/Header"

const MerchPage = () => {
    const navigate = useNavigate()

    return (
        <div>
            <Header />
            TEST MERCH PAGE
        </div>        
    )
}

export default MerchPage