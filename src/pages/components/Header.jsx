
import './header.scss'
import { Link } from 'react-router-dom';


function Header() {


    return (
        <div className='main-header'>
            <div className="header">
                <Link to="/">
                    <div className="cursor-pointer logo text-transparent bg-clip-text bg-gradient-to-r from-[#2B384C] to-[#643434]">
                        ANRA Studio<span className='sorces'>.sorces</span>
                    </div>
                </Link>

                <button className='btn' >visit ANRA Studio</button>
            </div>
        </div>
    )
}


export default Header