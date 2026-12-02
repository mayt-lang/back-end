
import { AuthenticatedLayout } from '../components/AuthenticatedLayout'
import { PublicLayout } from '../components/PublicLayout'
import { RouteErrorBoundary } from '../components/RouteErrorBoundary'

import { AnalyticsPage } from '../pages/AnalyticsPage'
import { CadastroPage } from '../pages/CadastroPage'
import { DashboardPage } from '../pages/DashboardPage'
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { RecuperarSenhaPage } from '../pages/RecuperarSenhaPage'
import { Sobre } from '../pages/Sobre'
import { RedefinirSenhaPage } from '../pages/RedefinirSenhaPage'
import { TasksPage } from '../components/TaskPage'
import { RequireAuth } from './guards/RequireAuth'


const routeConfig = [
  {
    element: <PublicLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        path: '/',
        element: <LandingPage />,
      },
      {
        path: '/login',
        element: <LoginPage />,
      },
      {
        path: '/cadastro',
        element: <CadastroPage />,
      },
      {
        path: '/recuperar-senha',
        element: <RecuperarSenhaPage />,
      },
      {
        path: '/sobre',
        element: <Sobre />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },

      { path: '/redefinir-senha',
         element: <RedefinirSenhaPage /> }
    ],
  },
  {
    element: <RequireAuth />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <AuthenticatedLayout />,
        children: [
          {
            path: '/dashboard',
            element: <DashboardPage />,
          },
          {
            path: '/tasks',
            element: <TasksPage />,
          },
          {
            path: '/analytics',
            element: <AnalyticsPage />,
          },
        ],
      },
    ],
  },
]

export { routeConfig }
