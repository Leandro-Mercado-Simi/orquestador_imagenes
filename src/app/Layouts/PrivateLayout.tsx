import Navbar from '../../widgets/header/Navbar'
import Drawer from '../../widgets/header/Drawer'
import { Outlet } from 'react-router-dom'
import { useState } from 'react'

const PrivateLayout = () => {
    const [drawerOpen, setDrawerOpen] = useState(false)

    return (
        <div className="flex flex-col h-screen">

            <section className="shrink-0">
                <Navbar onMenuClick={() => setDrawerOpen(prev => !prev)} />
            </section>

            <div className="flex flex-1 overflow-hidden">
                <Drawer
                    isOpen={drawerOpen}
                    onClose={() => setDrawerOpen(false)}
                />
                <main className="flex-1 overflow-y-auto bg-bg-page p-6">
                    <Outlet />
                </main>
            </div>

        </div>
    )
}

export default PrivateLayout