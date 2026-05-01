import { Detalhe } from "./Detalhe"
import { Pacote } from "./Pacote"

export class Voo{
    id: string
    data_envio: string
    detalhes: Detalhe
    listaPacotes: Pacote[]

    constructor(id: string, data_envio: string, detalhes: Detalhe, listaPacotes: Pacote[]){
        this.id = id
        this.data_envio = data_envio
        this.detalhes = detalhes
        this.listaPacotes = listaPacotes.map((item: any) => {
            return new Pacote (item.peso, item.descricao);
        })
    }

    exibirVoo(): void{
        console.log(`Id: ${this.id}`);
        console.log(`Lista sensores: `);

        this.detalhes.sensores.forEach(s => {
            console.log(`${s}`);
        })
    }

    getPesoTotal(): number{
        let soma: number = 0;
        this.listaPacotes.forEach(l => {
            soma = soma + l.peso;
        })
        return soma;
    }
}