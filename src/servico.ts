import { Empresa } from "./WorkMatch"

export class Servico implements Empresa {
    constructor(
        private nome: string,
        private preco: number
    ) {}

    getDescricao(): string {
        return this.nome
    }

    getPreco(): number {
        return this.preco
    }
}