'use client'

import { AuthCard, PasswordInput } from '@/components'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function CadastroPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("");
  const [senha, setSenha] = useState<string>("");
  const [confirmacao, setConfirmacao] = useState<string>("");
  const [mensagem, setMensagem] = useState<string>("");

  function continuar(event: React.FormEvent) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMensagem("Informe um e-mail válido.");
      return;
    }
    if (senha.length < 6) {
      setMensagem("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    if (senha !== confirmacao) {
      setMensagem("As senhas não conferem.");
      return;
    }
    router.push('/login');
  }

  return (
    <AuthCard title="Cadastro">
      <form onSubmit={continuar} noValidate className="flex flex-col">
        <input
          type="email"
          value={email}
          placeholder="Digite seu e-mail"
          aria-label="E-mail"
          autoComplete="email"
          onChange={event => setEmail(event.target.value)}
          className="field mb-8" />
        <div className="mb-8">
          <PasswordInput id="senha" value={senha} placeholder="Crie uma senha" autoComplete="new-password" onChange={setSenha} />
        </div>
        <PasswordInput id="confirmacao" value={confirmacao} placeholder="Confirme a senha" autoComplete="new-password" onChange={setConfirmacao} />

        <p role="alert" className="text-danger min-h-6 mt-4 text-center">{mensagem}</p>

        <button type="submit" className="btn self-center w-[300px] max-w-full mt-4">Continuar</button>

        <p className="text-center mt-8">
          Já tem uma conta? <Link href="/login" className="link">Entrar</Link>
        </p>
      </form>
    </AuthCard>
  );
}
