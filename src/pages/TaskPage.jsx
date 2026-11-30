import { useState } from 'react'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

const FILTROS_INICIAIS = {
  busca: '',
  status: 'todas',
  prioridade: 'todas',
  ordenarPor: 'recente',
}

const POR_PAGINA = 20


function TasksPage() {
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS)
  const [limite, setLimite] = useState(POR_PAGINA)

  const {
    dados: tasks,
    total,
    carregando,
    erro,
    recarregar,
  } = useTasks({ ...filtros, limite })

  function aoMudarFiltros(patch) {
    setFiltros((atual) => ({ ...atual, ...patch }))
    setLimite(POR_PAGINA)
  }

  return (
    <PageStateBoundary>
      <TaskList
        tasks={tasks ?? []}
        temFiltroAtivo={temFiltroAtivo}
        onAlterada={recarregar}
      />

      {tasks?.length > 0 ? (
        <div className={styles.paginacao}>
          <span>
            Mostrando {tasks.length} de {total} tarefas
          </span>

          {tasks.length < total ? (
            <Button
              variant="ghost"
              onClick={() =>
                setLimite((atual) => atual + POR_PAGINA)
              }
            >
              Carregar mais
            </Button>
          ) : null}
        </div>
      ) : null}
    </PageStateBoundary>
  )
}
