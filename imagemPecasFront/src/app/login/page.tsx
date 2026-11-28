'use client'

import { AuthCard, PasswordInput } from '@/components'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [senha, setSenha] = useState<string>("");
  const [mensagem, setMensagem] = useState<string>("");

  function entrar(event: React.FormEvent) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMensagem("Informe um e-mail válido.");
      return;
    }
    if (!senha) {
      setMensagem("Informe a senha.");
      return;
    }
    router.push('/galeria');
  }

  return (
    <AuthCard title="Login">
      <form onSubmit={entrar} noValidate className="flex flex-col">
        <input
          type="email"
          value={email}
          placeholder="E-mail"
          aria-label="E-mail"
          autoComplete="email"
          onChange={event => setEmail(event.target.value)}
          className="field mb-8" />
        <PasswordInput id="senha" value={senha} placeholder="Senha" autoComplete="current-password" onChange={setSenha} />
        <button
          type="button"
          onClick={() => setMensagem("A recuperação de senha não está disponível nesta versão.")}
          className="link self-start mt-3 text-left cursor-pointer">
          Esqueceu a senha?
        </button>

        <p role="alert" className="text-danger min-h-6 mt-4 text-center">{mensagem}</p>

        <button type="submit" className="btn self-center w-[300px] max-w-full mt-4">Entrar</button>

        <p className="text-center mt-12">
          Não possui uma conta? <Link href="/cadastro" className="link">cadastre-se</Link>
        </p>
      </form>
    </AuthCard>
  );
}
