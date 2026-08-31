export interface ConsultaPaginada {
  pagina?: number;
  limite?: number;
  buscar?: string;
  estado?: string;
  tipo?: string;
  destacado?: boolean;
  categoriaId?: string;
  orden?: string;
  incluidos?: string;
}

export interface ResultadoPaginado<T> {
  datos: T[];
  total: number;
  pagina: number;
  limite: number;
  totalPaginas: number;
}

export function normalizarPaginacion(consulta: ConsultaPaginada): {
  skip: number;
  take: number;
  pagina: number;
  limite: number;
} {
  const pagina = Math.max(consulta.pagina ?? 1, 1);
  const limite = Math.min(Math.max(consulta.limite ?? 10, 1), 100);
  return {
    skip: (pagina - 1) * limite,
    take: limite,
    pagina,
    limite,
  };
}
