import Image from "next/image";
import { useRouter } from "next/router";
import { FormEvent, useState } from "react";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) return;
    router.push("/clientes");
  };

  return (
    <div className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-zinc-100  text-[var(--zap-white)]`}>
      <main className="mx-auto flex rounded-sm min-h-screen w-full max-w-7xl items-center justify-center px-6 py-12 md:px-10">
        <section className="flex w-full items-center justify-center">
          <div className=" p-8 lg:p-12 flex flex-col w-full max-w-md justify-center bg-white rounded-lg shadow-md">
            <div className="  h-20 flex flex-row-reverse justify-center items-center">
              <Image src="/zapchurn-logo.png" alt="Logo ZAP" width={200} height={20} priority className="mb-6 mt-7" />

            </div>
            <form className="mt-6 space-y-4 " onSubmit={handleSubmit}>
              <div>
                <label htmlFor="email" className="mb-2 text-[var(--zap-magenta)] block text-sm font-bold uppercase tracking-[0.12em]">
                  Email institucional
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="h-11 w-full rounded-sm text-black border border-[var(--zap-magenta)] px-3 text-sm outline-none "
                  placeholder="exemplo@zap.co.ao"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-2 text-[var(--zap-magenta)] block text-sm font-bold uppercase tracking-[0.12em]">
                  Palavra-passe
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="h-11 w-full rounded-sm border border-[var(--zap-magenta)] px-3 text-sm outline-none text-black "
                  placeholder="********"
                />
              </div>

              <button
                type="submit"
                className="h-11 w-full border border-[var(--zap-magenta)] bg-[var(--zap-magenta)] text-xs font-black uppercase tracking-[0.1em] text-[var(--zap-white)] transition-transform hover:-translate-y-0.5 rounded-sm"
              >
                Entrar
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
