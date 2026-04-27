import { AddEmpresa } from "./AddEmpresa"

export class designer extends AddEmpresa{
getDescricao(): string {
    return super.getDescricao() + '+ designer da empresa'
}
getPreco(): number {
    return super.getPreco() + 10000
}
}