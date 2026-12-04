const BASE_URL = "http://192.168.50.174:8080/api";

export async function getHorarios() {
    const response = await fetch(`${BASE_URL}/horarios`);
    if (!response.ok) {
        throw new Error("Não foi possível carregar os horários.");
    }
    return response.json();
}