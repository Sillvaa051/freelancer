import { Feedback } from "./feedbacks"

export class reputacao {
    private feedbacks: Feedback[] = []

    adicionarFeedback(feedback: Feedback) {
        this.feedbacks.push(feedback)
    }

    calcularMedia(): number {
        if (this.feedbacks.length === 0) return 0

        const soma = this.feedbacks.reduce((t, f) => t + f.nota, 0)
        return soma / this.feedbacks.length
    }

    exibirFeedbacks() {
        this.feedbacks.forEach(f => {
            console.log(`${f.nota} ⭐ - ${f.comentario}`)
        })
    }
}