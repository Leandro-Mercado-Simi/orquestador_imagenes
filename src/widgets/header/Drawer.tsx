import { NavLink } from 'react-router-dom'
import { ROUTES } from '../../shared/constants/routes'
import Button from '../../shared/ui/Button'
import useAuth from '../../features/auth/auth.hooks'

interface DrawerProps {
    isOpen: boolean
    onClose: () => void
}

const navLinks = [
    { route: ROUTES.DASHBOARD, label: 'Cola de Trabajo', icon: '⬡' },
    { route: ROUTES.HISTORY, label: 'Historial', icon: '⏱' },
    { route: ROUTES.ALERTS, label: 'Alertas y Auditoría', icon: '⚠' },
    { route: ROUTES.PROFILE, label: 'Perfil', icon: '◎' },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive
        ? 'bg-primary-50 text-primary-600'
        : 'text-text-secondary hover:bg-background-primary hover:text-text-primary'
    }`

const Drawer = ({ isOpen, onClose }: DrawerProps) => {
    const { logout, user } = useAuth()

    const handleLogout = () => {
        logout()
        onClose()
    }

    return (
        <>
            <div
                onClick={onClose}
                className={`
                    fixed inset-0 z-40 bg-black/40 transition-opacity duration-300
                    lg:hidden
                    ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
                `}
            />

            <aside
                className={`
                    fixed top-0 left-0 z-50 h-full w-64
                    bg-bg-page border-r border-neutral-200
                    flex flex-col
                    transition-transform duration-300 ease-in-out

                    lg:static lg:translate-x-0 lg:z-auto lg:shrink-0

                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                `}
            >
                <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-200 lg:hidden">
                    <span className="font-semibold text-text-primary">Menú</span>
                    <button
                        onClick={onClose}
                        className="text-text-secondary hover:text-text-primary transition-colors"
                        aria-label="Cerrar menú"
                    >
                        ✕
                    </button>
                </div>

                <div className="hidden lg:block h-6" />

                <nav className="flex flex-col gap-1 px-3 flex-1">
                    {navLinks.map(({ route, label, icon }) => (
                        <NavLink
                            key={route}
                            to={route}
                            className={linkClass}
                            onClick={onClose}
                        >
                            <span className="text-base">{icon}</span>
                            {label}
                        </NavLink>
                    ))}
                </nav>

                <div className="px-3 py-4 border-t border-neutral-200 flex flex-col gap-2">
                    {user && (
                        <div className="px-4 py-2">
                            <p className="text-xs font-medium text-text-primary truncate">{user.name}</p>
                            <p className="text-xs text-text-secondary truncate">{user.email}</p>
                        </div>
                    )}
                    <Button
                        variant="danger"
                        styleVariant="outlined"
                        size="sm"
                        className="w-full"
                        onClick={handleLogout}
                    >
                        Cerrar sesión
                    </Button>
                </div>
            </aside>
        </>
    )
}

export default Drawer
