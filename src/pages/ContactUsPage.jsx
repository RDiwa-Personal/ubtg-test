import { useNavigate } from "react-router-dom"

import Header from "../components/header/Header"

const ContactUsPage = () => {
    const navigate = useNavigate()

    return (
        <div>
            <Header />
            TEST CONTACT US PAGE
        </div>        
    )
}

export default ContactUsPage