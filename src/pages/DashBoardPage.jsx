
import { useNavigate } from 'react-router-dom'
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react'

import { StatCard } from '../components/StatCard'
import { useAuth } from '../context/AuthContext'
import { useResumo } from '../hooks/useResumo'
import { useTasks } from '../hooks/useTasks'

const MAX_PROXIMAS = 5

function DashboardPage() {
  const { usuario } = useAuth()
  const navigate = useNavigate()

  const resumo = useResumo()

  const proximasTarefas = useTasks({
    status: 'pendente',
    ordenarPor: 'prazo',
    limite: MAX_PROXIMAS,
  })

  const carregando =
    resumo.carregando || proximasTarefas.carregando

  const erro = resumo.erro || proximasTarefas.erro

  function recarregar() {
    resumo.recarregar()
    proximasTarefas.recarregar()
  }

  const primeiroNome = usuario?.nome?.split(' ')[0] ?? ''

  const numeros = resumo.dado ?? {
    total: 0,
    pendentes: 0,
    concluidas: 0,
    atrasadas: 0,
  }

  const proximas = proximasTarefas.dado ?? []

  return (
    <div>
      <h1>Olá, {primeiroNome}!</h1>

      {carregando && <p>Carregando informações...</p>}

      {erro && (
        <div>
          <p>Não foi possível carregar os dados.</p>
          <button onClick={recarregar}>
            Tentar novamente
          </button>
        </div>
      )}

      <div className="stat-grid">
        <StatCard
          icon={ClipboardList}
          label="Total"
          value={numeros.total}
        />

        <StatCard
          icon={Clock}
          label="Pendentes"
          value={numeros.pendentes}
          tone="warning"
        />

        <StatCard
          icon={CheckCircle2}
          label="Concluídas"
          value={numeros.concluidas}
          tone="success"
        />

        <StatCard
          icon={AlertTriangle}
          label="Atrasadas"
          value={numeros.atrasadas}
          tone="danger"
        />
      </div>

      {/* Próximas tarefas podem ser exibidas aqui */}
    </div>
  )
}

export { DashboardPage }
