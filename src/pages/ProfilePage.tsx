import useAuth from '../features/auth/auth.hooks'
import Button from '../shared/ui/Button'

const ProfilePage = () => {
    const { user, logout } = useAuth()

    const initials = user?.name ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'U'

    return (
        <div className="flex flex-col gap-6 max-w-3xl mx-auto pb-12">
            <div>
                <h1 className="text-xl font-semibold text-neutral-900">Perfil de Usuario</h1>
                <p className="text-sm text-neutral-500 mt-0.5">Gestión de tu cuenta y preferencias del sistema</p>
            </div>

            <div className="bg-white border border-neutral-200 rounded-xl shadow-sm p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-6">
                <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-3xl font-bold flex-shrink-0">
                    {initials}
                </div>
                <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                    <h2 className="text-2xl font-semibold text-neutral-900">{user?.name || 'Usuario'}</h2>
                    <p className="text-neutral-500 font-medium mb-1">{user?.role || 'Médico Radiólogo'}</p>
                    <p className="text-sm text-neutral-400 font-mono mb-4">{user?.email || 'usuario@hospital.com'}</p>
                    
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 mb-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Cuenta Activa
                    </span>
                </div>
                <div>
                    <Button variant="danger" styleVariant="outlined" onClick={logout}>
                        Cerrar Sesión
                    </Button>
                </div>
            </div>

        </div>
    )
}

export default ProfilePage
