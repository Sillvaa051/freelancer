import { Servico } from "./servico"
import * as rl from "readline-sync"
import { Freelancer } from "./freeLancer"
import { ProgramadorServico } from "./programador"
import { Feedback } from "./feedbacks"
import { designer } from "./designer"


const servico = new Servico("Criação de logo", 500)

const servicoFinal = new ProgramadorServico(
    new designer (servico)
)

const ana = new Freelancer ("Ana")
const nome = rl.question("Digite seu nome: ")
console.log(nome)

ana.adicionarServico(servicoFinal)

ana.adicionarFeedback(new Feedback("Perfeito!", 5))
ana.adicionarFeedback(new Feedback("Muito bom!", 4))

ana.listarServicos()
ana.mostrarReputacao()

console.log("Categoria:", ana.getCategoria())