
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
import styles from '../styles/components/LoginForm.module.css'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erroCredenciais, setErroCredenciais] = useState(null)
  const [carregando, setCarregando] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  async function aoSubmeter(evento) {
    evento.preventDefault()
    setErroCredenciais(null)

    if (!email.trim() || !senha) {
      setErroCredenciais('Preencha o e-mail e a senha.')
      return
    }

    setCarregando(true)

    try {
      const usuario = await login(email.trim(), senha)

      if (!usuario) {
        setErroCredenciais('E-mail ou senha incorretos.')
        return
      }

      navigate('/dashboard')
    } catch (erro) {
      setErroCredenciais(
        erro.message || 'Não foi possível realizar o login.'
      )
    } finally {
      setCarregando(false)
    }
  }

  return (
    <Card className={styles.card}>
      <h1 className={styles.titulo}>Entrar</h1>

      <form
        onSubmit={aoSubmeter}
        className={styles.formulario}
        noValidate
      >
        <Input
          label="E-mail"
          id="email"
          type="email"
          placeholder="voce@exemplo.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <Input
          label="Senha"
          id="senha"
          type="password"
          placeholder="••••••••"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
        />

        {erroCredenciais && (
          <p role="alert" className={styles.erroGeral}>
            {erroCredenciais}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          disabled={carregando}
        >
          {carregando ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>

      <p className={styles.rodape}>
        Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
      </p>

      <p className={styles.rodape}>
        <Link to="/recuperar-senha">Esqueci minha senha</Link>
      </p>
    </Card>
  )
}

export { LoginForm }
