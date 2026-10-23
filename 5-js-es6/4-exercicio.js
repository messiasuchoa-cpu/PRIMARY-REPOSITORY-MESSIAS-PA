const listaDeAlunos = [
    { nome: 'Ana', nota: 5.0},
    { nome: 'Bruno', nota: 10.0},
    { nome: 'Maria', nota: 2.0},
    { nome: 'Marta', nota: 7.0},
    { nome: 'Cecília', nota: 6.0},
]

console.log('\nMostre todos os alunos, seus nomes e suas notas: ')
listaDeAlunos.forEach(l => console.log(`${l.nome} tem ${l.nota} nota.`))

console.log('\nMostre a média geral da turma: ')


console.log('\nMostre o nome e nota dos alunos com nota abaixo de 7.0: ')
const menorASete = listaDeAlunos.filter(l => l.nota < 7.0)
menorASete.forEach(l => console.log(`${l.nome} tem ${l.nota} nota.`))

console.log('\nMostre apenas o nome dos alunos com nota maior ou igual a 7.0: ')
const maiorOuIgualASete = listaDeAlunos.filter(l => l.nota >= 7.0)
maiorOuIgualASete.forEach(l => console.log(`${l.nome} tem ${l.nota} nota.`))

console.log('\nMostre apenas o nome e a nota do aluno Bruno: ')
const BrunoEncontrado = listaDeAlunos.find(l => l.nome === 'Bruno')
console.log(BrunoEncontrado)
console.log(`${BrunoEncontrado.nome} tem ${BrunoEncontrado.nota} nota`)

console.log('\nSome todas as notas: ')
const somaNotas = listaDeAlunos.reduce((total, l) => total + l.nota, 0)
console.log(`Total das notas: ${somaNotas}` )

console.log('\nListe o nome de todos os alunos sem mostra as notas: ')
const nomes = listaDeAlunos.map(l => l.nome)
nomes.forEach(nome => console.log(`${nome};`))