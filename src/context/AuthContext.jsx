
import { createContext, useContext, useEffect, useState } from 'react'

import { registrarAoSessaoInvalida } from '../services/httpCliente'
import { usuarioService } from '../services/usuarioService'
import { lerToken, persistirToken } from './authStorage'

const AuthContext = createContext(null)

function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)

  useEffect(() => {
    let cancelado = false

    registrarAoSessaoInvalida(() => {
      persistirToken(null)
      setUsuario(null)
    })

    async function hidratar() {
      if (!lerToken()) return

      try {
        const conta = await usuarioService.buscarContaAtual()
        if (!cancelado) setUsuario(conta)
      } catch {
        // A sessão inválida já foi tratada pelo httpClient
      }
    }

    hidratar()

    return () => {
      cancelado = true
    }
  }, [])

  function abrirSessao(sessao) {
    persistirToken(sessao.accessToken)
    setUsuario(sessao.usuario)
    return sessao.usuario
  }

  async function login(email, senha) {
    const sessao = await usuarioService.verificarCredenciais(email, senha)

    if (!sessao) {
      return null
    }

    return abrirSessao(sessao)
  }

  function logout() {
    setUsuario(null)
    persistirToken(null)
  }

  async function cadastrar(dados) {
    await usuarioService.criar(dados)
    return login(dados.email, dados.senha)
  }

  return (
    <AuthContext.Provider
      value={{
        usuario,
        setUsuario,
        login,
        logout,
        cadastrar,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

function useAuth() {
  return useContext(AuthContext)
}

export { AuthContext, AuthProvider, useAuth }
