import { CalendarCheck, Flame, Percent, Timer } from 'lucide-react'
import { useAnalytics } from '../hooks/useAnalytics'

function AnalyticsPage() {
  const { dado, carregando, erro, recarregar } = useAnalytics(DIAS_JANELA)
  const taxaConclusao = dado?.taxaConclusao ?? 0
  const concluidasNaJanela = dado?.concluidasNaJanela ?? 0

  const porDia = (dado?.concluidasPorDia ?? []).map(({ dia, quantidade }) => ({
    chave: dia,
    label: FORMATADOR_DIA_SEMANA.format(new Date(`${dia}T00:00:00`)),
    quantidade,
  }))
  const maiorPorDia = Math.max(1, ...porDia.map((dia) => dia.quantidade))

  const porPrioridade = ORDEM_PRIORIDADE.map((prioridade) => ({
    prioridade,
    quantidade: dado?.pendentesPorPrioridade[prioridade] ?? 0,
  }))
  const maiorPorPrioridade = Math.max(1, ...porPrioridade.map((item) => item.quantidade))

  const tempoMedio = dado?.tempoMedioConclusaoDias
  const noPrazo = dado?.percentualNoPrazo

  return (
    <div>
      {/* seu conteúdo que já existia (cabeçalho, gráficos, etc.) */}

      <StatCard
        icon={Flame}
        label="Concluídas em 7 dias"
        value={concluidasNaJanela}
        tone="success"
      />
      <StatCard
        icon={Timer}
        label="Tempo médio para concluir"
        value={tempoMedio == null ? '–' : `${tempoMedio.toLocaleString('pt-BR')} dias`}
      />
      <StatCard
        icon={CalendarCheck}
        label="Concluídas no prazo"
        value={noPrazo == null ? '–' : `${noPrazo}%`}
        tone="primary"
      />
    </div>
  )
}
export { AnalyticsPage }