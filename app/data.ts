export type Publication = {title:string; authors:string; year:number; venue:string; type:'journal'|'conference'; url:string; doi?:string};
// Insira somente publicações verificadas. Exemplo de estrutura: consulte README.
export const publications:Publication[]=[];
export const links=[{name:'Lattes',url:'http://lattes.cnpq.br/1499121169077928'},{name:'ORCID',url:'https://orcid.org/0000-0002-2089-1758'},{name:'LinkedIn',url:'https://br.linkedin.com/in/celsobarreto73'}];
