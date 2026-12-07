import { useState } from 'react'
import { navigation } from '../data/navigation'

export default function Header() {
    const [menuAberto, setMenuAberto] = useState(false)

    return (
        <header className="sticky top-0 z-50 border-b border-white/20 bg-indigo-500/95 backdrop-blur">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
                <a href="#" aria-label="GC Solar - Início" className="flex items-center">
                    <img
                        src="/logo-gc-solar.png"
                        alt="GC Solar - Investimento fotovoltaico"
                        width={250}
                        height={250}
                        className="h-14 w-auto md:h-16"
                    />
                </a>

                {/* Menu para desktop */}
                <nav aria-label="Menu principal" className="hidden md:block">
                    <ul className="flex items-center gap-8">
                        {navigation.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    className="text-sm font-semibold tracking-wide text-white/90 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Botão do menu para celular */}
                <button
                    type="button"
                    onClick={() => setMenuAberto((aberto) => !aberto)}
                    aria-expanded={menuAberto}
                    aria-controls="menu-mobile"
                    className="rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold text-white md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                    {menuAberto ? 'Fechar' : 'Menu'}
                </button>
            </div>

            {/* Menu para celular */}
            {menuAberto && (
                <nav id="menu-mobile" aria-label="Menu principal" className="border-t border-white/20 md:hidden">
                    <ul className="flex flex-col px-6 py-2">
                        {navigation.map((item) => (
                            <li key={item.href}>
                                <a
                                    href={item.href}
                                    onClick={() => setMenuAberto(false)}
                                    className="block py-3 text-base font-semibold text-white/90 hover:text-white"
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    )
}