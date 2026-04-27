import { Empresa } from "./WorkMatch";

export abstract class AddEmpresa implements Empresa{

    constructor (protected Empresa: Empresa){}
    getDescricao(): string {

        return this.Empresa.getDescricao ()
    }
    getPreco(): number {
       return this.Empresa.getPreco()
    }

}