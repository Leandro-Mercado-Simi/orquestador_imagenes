import { createBrowserRouter, Navigate } from 'react-router-dom'
import PublicLayout from './Layouts/PublicLayout'
import PrivateLayout from './Layouts/PrivateLayout'
import ProtectedRoute from './ProtectedRoute'
import { ROUTES } from '../shared/constants/routes'

import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import ProfilePage from '../pages/ProfilePage'

export const router = createBrowserRouter([

    // Rutas públicas
    {
        element: <PublicLayout />,
        children: [
            {
                path: ROUTES.HOME,
                element: <LoginPage />,
            },
        ],
    },

    // Rutas protegidas
    {
        element: <ProtectedRoute />,
        children: [
            {
                element: <PrivateLayout />,
                children: [
                    {
                        path: ROUTES.DASHBOARD,
                        element: <DashboardPage />,
                    },
                    {
                        path: ROUTES.PROFILE,
                        element: <ProfilePage />,
                    },
                ],
            },
        ],
    },

    // Fallback
    {
        path: '*',
        element: <Navigate to={ROUTES.HOME} replace />,
    },
])

export default router
