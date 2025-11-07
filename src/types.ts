export interface Ganho {
  id: string;
  valor: number;
  turno: 'Manhã' | 'Noite';
  data: string;
}

export interface Despesa {
  id: string;
  combustivel: number;
  aluguel: number;
  outras: number;
  data: string;
}

export interface Config {
  metaDiaria: number;
  combustivelMedio: number;
  aluguelSemanal: number;
}

export interface DadosDiarios {
  dia: string;
  ganhos: number;
  despesas: number;
  lucro: number;
  metaAtingida: boolean;
}
