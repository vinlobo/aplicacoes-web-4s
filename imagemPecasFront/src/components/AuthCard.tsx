interface AuthCardProps {
  title: string;
  children: React.ReactNode;
}

export const AuthCard: React.FC<AuthCardProps> = ({ title, children }: AuthCardProps) => {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-10">
      <section className="w-full max-w-[526px] bg-white px-7 py-10">
        <h1 className="text-center text-5xl mb-10">{title}</h1>
        {children}
      </section>
    </main>
  )
}
