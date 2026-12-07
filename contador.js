import { supabase } from "./banco.js";

const diasElemento = document.getElementById("dias");
const horasElemento = document.getElementById("horas");
const minutosElemento = document.getElementById("minutos");
const segundosElemento = document.getElementById("segundos");
const statusElemento = document.getElementById("status");

async function iniciarContador() {
    try {
        const { data, error } = await supabase
            .from("relacionamento")
            .select("data_inicio")
            .limit(1)
            .maybeSingle();

        if (error) {
            throw error;
        }

        if (!data) {
            throw new Error("Data de início não encontrada.");
        }

        const dataInicio = new Date(data.data_inicio);

        function atualizarContador() {
            const agora = new Date();
            const diferenca = agora - dataInicio;

            if (diferenca < 0) {
                statusElemento.textContent = "Nossa contagem começará em breve.";
                return;
            }

            const segundosTotais = Math.floor(diferenca / 1000);

            const dias = Math.floor(segundosTotais / 86400);
            const horas = Math.floor((segundosTotais % 86400) / 3600);
            const minutos = Math.floor((segundosTotais % 3600) / 60);
            const segundos = segundosTotais % 60;

            diasElemento.textContent = dias;
            horasElemento.textContent = String(horas).padStart(2, "0");
            minutosElemento.textContent = String(minutos).padStart(2, "0");
            segundosElemento.textContent = String(segundos).padStart(2, "0");
        }

        atualizarContador();
        setInterval(atualizarContador, 1000);

        statusElemento.textContent = "Contando cada segundo da nossa história.";
    } catch (error) {
        console.error("Erro ao carregar contador:", error);
        statusElemento.textContent = "Não foi possível carregar a contagem.";
    }
}

iniciarContador();