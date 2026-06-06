import type { Metadata } from 'next';

export const metadata = {
    title: "Meu App tRPC",
    description: "Criado com Next.js e Typescript"
};

export default function RootLayout( {children} : { children: React.ReactNode }) {
    return (
        <html lang="pt-BR">
            <body>{children}</body>
        </html>
    )
}