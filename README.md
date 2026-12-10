# Portal acadêmico — Celso Barreto da Silva

## Executar localmente
Node.js 22 recomendado.

```bash
npm install
npm run dev
```
Abra http://localhost:3000. Para validar a compilação: `npm run build`.

## GitHub e Vercel
Crie um repositório vazio no GitHub. Envie os arquivos desta pasta para a raiz do repositório. No Vercel, escolha Add New > Project, importe o repositório, selecione Next.js e Deploy. Não são necessárias variáveis de ambiente.

## Conteúdo
Edite `app/data.ts` para inserir publicações verificadas. Cada registro possui title, authors, year (número), venue, type ('journal' ou 'conference'), url e doi opcional (sem prefixo https://doi.org/). Edite `app/page.tsx` para alterar biografia e textos em português e inglês. O monograma CBS é provisório; substitua por fotografia autorizada. O contato inicial é via LinkedIn. Revise os vínculos e informações acadêmicas antes de publicar.

O portal não consulta APIs externas automaticamente, não contém artigos fictícios e não apresenta métricas bibliométricas não verificadas. A seleção de idioma é local à sessão da página. A compilação precisa ser validada em ambiente com dependências instaladas.
"# celso-academic-portal" 
