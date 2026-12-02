import { useState } from 'react'
import { taskService } from '../services/taskService'
function useCriarTask(aoConcluir) {
    const [enviando, setEnviando] = useState(false)
    const [erro, setErro] = useState(null)

    async function  criar(dados) { 
        setEnviando(true)
        setErro(null)
        try {
            aoConcluir?.(nova)
            return nova
        }   catch (e) {
            setErro(e)
            throw e 
        } finally {
            setEnviando(false)
        }
    }
    

    return { criar, enviando, erro }
    }
    export { useCriarTask}
