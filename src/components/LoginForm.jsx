import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { Button } from "./Button"
import  {Card }from "./Card"
import {Input} from "./Input"
import styles from "../styles/components/LoginForm.module.css"

function LoginForm() {
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const { login } = useAuth()
  const navigate = useNavigate()
  const [erroCredenciais, setErroCredenciais] = useState(null)

  async function aoSubmeter(evento) {
  evento.preventDefault()

  setErroCredenciais(null)

  const usuario = await login(email, senha)

  if (!usuario) {
    setErroCredenciais("E-mail ou senha incorretos.")
    return
  }

  navigate("/dashboard")
}

  return  (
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

        <Button type="submit" variant="primary">
          Entrar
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


} export { LoginForm } 