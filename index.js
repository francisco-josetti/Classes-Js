class Exam{
    constructor(weights, answers){
        this.answers = answers
        this.weights = weights
        this.stdexams = []
    }
    add(exam){
        this.stdexams.push(exam)
    }

    grades(){
        let nota = 0
        const notas = []
        for (let i = 0; i < this.stdexams.length; i++){
            nota = 0
            for (let j = 0; j < this.stdexams[i].length; j++){
                if (this.stdexams[i][j] == this.answers[j]){
                    nota += this.weights[j]
                } 
            }
            notas.push(nota)
        }
        return notas
    }
    avg(){
        const notas = this.grades()
        let sum = 0
        for (let i = 0; i < notas.length; i++){
            sum += notas[i]
        }
        return sum/notas.length
    }

    min(qtd=1){
        const menores = []
        const notas = this.grades()
        notas.sort((a, b) => a-b)
        for (let i = 0; i < qtd; i++){
            menores.push(notas[i])
        }
        return menores
    }

    max(qtd=1){
        const maiores = []
        const notas = this.grades()
        notas.sort((a,b) => b-a)
        for (let i = 0; i < qtd; i++){
            maiores.push(notas[i])
        }
        return maiores
    }

    lt(value){
        const notas = this.grades()
        const limit = []
        for (let i = 0; i < notas.length; i++){
            if (notas[i] < value){
                limit.push(notas[i])
            }
        }
        return limit
    }

    gt(value){
        const notas = this.grades()
        const limit = []
        for (let i = 0; i < notas.length; i++){
            if (notas[i] > value){
                limit.push(notas[i])
            }
        }
        return limit
    }
}



const exame = new Exam([2, 2, 3, 1], ["a","a","b","d"])
exame.add(["a","a","a","a"])
exame.add(["a","b","a","a"])
exame.add(["a","a","a","d"])
exame.add(["b","a","d","a"])
console.log(exame.avg())
console.log(exame.min(4))
console.log(exame.max())
console.log(exame.lt(3))
console.log(exame.gt(2))