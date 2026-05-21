import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../features/auth/auth.hooks'
import { ROUTES } from '../shared/constants/routes'
import Spinner from '../shared/ui/Spinner'

const ProtectedRoute = () => {
    const { isAuthenticated, isLoading } = useAuth()

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen bg-bg-page">
                <Spinner />
            </div>
        )
    }

    return isAuthenticated
        ? <Outlet />
        : <Navigate to={ROUTES.HOME} replace />
}

export default ProtectedRoute
