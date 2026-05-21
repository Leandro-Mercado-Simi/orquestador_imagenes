import { Link } from 'react-router-dom'
import { ROUTES } from '../../shared/constants/routes'
import logo from '../../shared/assets/salud.png'

interface NavbarProps {
    onMenuClick?: () => void;
}


const Navbar = ({ onMenuClick }: NavbarProps) => {
    return (
        <nav className="h-20 relative w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between z-30 bg-linear-to-r from-primary-900 to-primary-500 transition-all">

            <Link to={ROUTES.HOME}>
                <div className='flex flex-row items-center justify-around max-w-54'>
                    <img src={logo} className="h-6 mr-3 sm:h-9" alt="Landwind Logo" />
                    <h2 className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">Orquestador</h2>
                </div>
            </Link>
            {/* <ul className="text-white md:flex hidden items-center gap-10">
                <li><a className="hover:text-white/70 transition" href="#">Home</a></li>
                <li><a className="hover:text-white/70 transition" href="#">Services</a></li>
                <li><a className="hover:text-white/70 transition" href="#">Portfolio</a></li>
                <li><a className="hover:text-white/70 transition" href="#">Pricing</a></li>
            </ul> */}

            {/* <Button variant='secondary' styleVariant='ghost' className='text-text-inverse' size='sm'>
                Iniciar sesión
            </Button> */}

            <button aria-label="menu-btn" type="button" className="menu-btn inline-block md:hidden active:scale-90 transition" onClick={onMenuClick}>
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="#fff">
                    <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
                </svg>
            </button>

            <div className="mobile-menu absolute top-17.5 left-0 w-full bg-linear-to-r from-primary-900 to-primary-500 p-6 hidden md:hidden">
                <ul className="flex flex-col space-y-4 text-white text-lg">
                    <li><Link to={ROUTES.HOME} className="text-sm">Home</Link></li>
                    {/* <li><a href="#" className="text-sm">Services</a></li>
                    <li><a href="#" className="text-sm">Portfolio</a></li>
                    <li><a href="#" className="text-sm">Pricing</a></li> */}
                </ul>
                {/* <Button variant='secondary' styleVariant='ghost' className='text-text-inverse'>
                    Iniciar sesión
                </Button> */}
            </div>
        </nav>

    )
}

export default Navbar

