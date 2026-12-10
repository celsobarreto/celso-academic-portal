import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Celso Barreto da Silva | Academic Research',description:'Pesquisa em vulnerabilidade energética, ciência de dados e sustentabilidade urbana. Academic research in energy vulnerability and data science.'};
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="pt-BR"><body>{children}</body></html>}
