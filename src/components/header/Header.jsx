import {
    AppBar,
    Box,
    Toolbar,
    Button
} from "@mui/material"

import HomeIcon from '@mui/icons-material/Home';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import PermPhoneMsgIcon from '@mui/icons-material/PermPhoneMsg';

import { useNavigate } from "react-router-dom"

const Header = () => {
    const navigate = useNavigate()

    const headerOptionClicked = (value) => {
        navigate(`/${value}`)
    }

    return (
        <Box sx={{ flexGrow: 1}}>
            <AppBar position="static">
                <Toolbar>
                    <Button
                        variant="h5"
                        sx={{ flexGrow: 1}}
                        onClick={() => {headerOptionClicked('')}}
                    >
                        <HomeIcon/>
                        HOME
                    </Button>
                    <Button
                        variant="h5"
                        sx={{ flexGrow: 1}}
                        onClick={() => {headerOptionClicked('hall-of-fame')}}
                    >
                        <EmojiEventsIcon/>
                        HALL OF FAME
                    </Button>
                    <Button
                        variant="h5"
                        sx={{ flexGrow: 1}}
                        onClick={() => {headerOptionClicked('schedule')}}
                    >
                        <CalendarTodayIcon/>
                        SCHEDULE
                    </Button>
                    <Button
                        variant="h5"
                        sx={{ flexGrow: 1}}
                        onClick={() => {headerOptionClicked('merch')}}
                    >
                        <ShoppingBasketIcon/>
                        MERCH
                    </Button>
                    <Button
                        variant="h5"
                        sx={{ flexGrow: 1}}
                        onClick={() => {headerOptionClicked('contact-us')}}
                    >
                        <PermPhoneMsgIcon/>
                        CONTACT US
                    </Button>
                </Toolbar>
            </AppBar>
        </Box>
    )
}

export default Header