
import { useCallback, useEffect, useState } from 'react'

function useAsync(operacao) {
  const [dado, setDado] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)

  const executar = useCallback(async () => {
    setCarregando(true)
    setErro(null)

    try {
      const resultado = await operacao()
      setDado(resultado)
      return resultado
    } catch (error) {
      setErro(error)
      return null
    } finally {
      setCarregando(false)
    }
  }, [operacao])

  useEffect(() => {
    executar()
  }, [executar])

  return {
    dado,
    carregando,
    erro,
    recarregar: executar,
  }
}

export { useAsync }
