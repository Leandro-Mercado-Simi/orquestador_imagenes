import { Outlet } from 'react-router-dom'
import Navbar from '../../widgets/header/Navbar'

const PublicLayout = () => {
    return (
        <div className='min-h-screen bg-bg-page flex flex-col'>
            <Navbar />
            <main className='flex-1 overflow-y-auto'>
                <Outlet />
            </main>
        </div>
    )
}

export default PublicLayout