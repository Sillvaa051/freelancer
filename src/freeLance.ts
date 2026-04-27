import { AddEmpresa } from "./AddEmpresa"

export class FreeLance extends AddEmpresa {
    getDescricao(): string {
        return super.getDescricao() + " + freelancer organização geral"
    }

    getPreco(): number {
        return super.getPreco() + 800
    }
}