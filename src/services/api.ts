const BASE_URL = "http://192.168.50.174:8080/api";

export interface AulaItem {
    id: string;
    time: string;
    name: string;
    room: string;
}

export interface DiaSchedule {
    id: string;
    day: string;
    classes: AulaItem[];
}

export interface ItemCardapioDTO {
    categoria: string;
    descricao: string;
}

export interface DiaCardapioDTO {
    dia: string;
    data: string;
    feriado: boolean;
    itens: ItemCardapioDTO[];
}

export interface RefeicaoCardapioDTO {
    horario: string;
    dias: DiaCardapioDTO[];
}

export interface CardapioSemanalDTO {
    semana: string;
    almoco: RefeicaoCardapioDTO;
    jantar: RefeicaoCardapioDTO;
}


export async function getHorarios(): Promise<DiaSchedule[]> {
    const response = await fetch(`${BASE_URL}/horarios`);
    if (!response.ok) {
        throw new Error("Não foi possível carregar os horários.");
    }
    return response.json();
}

export interface DadosDiscenteDTO {
    nomeCompleto: string;
    matricula: string;
    curso: string;
    status: string;
    entrada: string;
    ira: string;
    mc: string;
    iea: string;
    integralizacao: string;
}

export interface AtualizacaoSigaaDTO {
    id: string;
    titulo: string;
    descricao: string;
    data: string;
}

export interface AtividadeSigaaDTO {
    id: string;
    data: string;
    prazoRelativo: string;
    disciplina: string;
    descricao: string;
}

export interface ResumoSigaaDTO {
    discente: DadosDiscenteDTO;
    atualizacoes: AtualizacaoSigaaDTO[];
    atividades: AtividadeSigaaDTO[];
}

export async function syncResumoSigaa(
    login: string,
    senha: string
): Promise<ResumoSigaaDTO> {
    const response = await fetch(`${BASE_URL}/sigaa/resumo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, senha }),
    });

    const data = await response.json().catch(() => null);
    if (!response.ok) {
        throw new Error(
            data?.erro || `Erro ao buscar resumo do SIGAA (${response.status}).`
        );
    }
    return data;
}

export async function getCardapio(): Promise<CardapioSemanalDTO> {
    const response = await fetch(`${BASE_URL}/cardapio`);
    if (!response.ok) {
        throw new Error(`Erro ao buscar cardápio (${response.status}).`);
    }
    return response.json();
}

export async function syncHorariosSigaa(login: string, senha: string): Promise<DiaSchedule[]> {
    const response = await fetch(`${BASE_URL}/sigaa/horarios`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ login, senha }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(data?.erro || "Não foi possível sincronizar com o SIGAA.");
    }

    return data;
}