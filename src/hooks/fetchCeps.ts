import { useQuery } from "@tanstack/react-query";
import type { Cep } from "../types/types";

const fetchCeps = async (cep: string): Promise<Cep> => {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    
    if(!response.ok) throw new Error('Erro ao buscar cep');

    const data = await response.json();
    
    if(data.erro) {
        throw new Error('CEP não encontrado');
    }

    return data;
}

export function useCeps(cep: string) {
    return useQuery<Cep>({
        queryKey: ['ceps', cep],
        queryFn: () => fetchCeps(cep),
        enabled: false,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    })
}