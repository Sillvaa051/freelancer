import { AddEmpresa } from "./AddEmpresa"

export class ProgramadorServico extends AddEmpresa {
    getDescricao(): string {
        return super.getDescricao() + " + programação"
    }

    getPreco(): number {
        return super.getPreco() + 1500
    }
}