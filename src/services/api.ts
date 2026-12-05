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

export async function getHorarios(): Promise<DiaSchedule[]> {
    const response = await fetch(`${BASE_URL}/horarios`);
    if (!response.ok) {
        throw new Error("Não foi possível carregar os horários.");
    }
    return response.json();
}

export async function getCardapio() {
    const response = await fetch(`${BASE_URL}/cardapio`);
    if (!response.ok) {
        throw new Error("Não foi possível carregar o cardápio.");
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