import { Empresa } from "./WorkMatch"
import { reputacao } from "./reputacao"
import { Feedback } from "./feedbacks"

export class Freelancer {
    private servicos: Empresa[] = []
    private reputacao: reputacao = new reputacao()

    constructor(public nome: string) {}

    getCategoria(): string {
        return "Freelancer"
    }


    adicionarServico(servico: Empresa) {
        this.servicos.push(servico)
    }

    adicionarFeedback(feedback: Feedback) {
        this.reputacao.adicionarFeedback(feedback)
    }

    listarServicos() {
        this.servicos.forEach(s => {
            console.log(`${s.getDescricao()} - R$ ${s.getPreco()}`)
        })
    }

    mostrarReputacao() {
        this.reputacao.exibirFeedbacks()
        console.log("Média:", this.reputacao.calcularMedia())
    }
}