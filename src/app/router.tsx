import { createBrowserRouter, Navigate } from 'react-router-dom'
import PublicLayout from './Layouts/PublicLayout'
import PrivateLayout from './Layouts/PrivateLayout'
import ProtectedRoute from './ProtectedRoute'
import { ROUTES } from '../shared/constants/routes'

import LoginPage from '../pages/LoginPage'
import DashboardPage from '../pages/DashboardPage'
import HistoryPage from '../pages/HistoryPage'
import AlertsPage from '../pages/AlertsPage'
import OrderDetailPage from '../pages/OrderDetailPage'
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
                        path: ROUTES.HISTORY,
                        element: <HistoryPage />,
                    },
                    {
                        path: ROUTES.ALERTS,
                        element: <AlertsPage />,
                    },
                    {
                        path: ROUTES.ORDER_DETAIL,
                        element: <OrderDetailPage />,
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
