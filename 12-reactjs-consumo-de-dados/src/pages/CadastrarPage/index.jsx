import { useState } from 'react'
import './styles.css'
import api from '../../services/api'

export default function Cadastar() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState('')

    async function cadastrarCliente(event) {
        // Evita que a página seja recarregada quando mudar os dados.
        event.preventDefault()
        setMensagem('')
        setErro('')

        // O código abaixo pode dar erro.
        // O try é para tentar
        // O catch é para capturar o erro e mostrar uma mensagem 
        // mais organizada para o usuário.
        try {
            await api.post('/usuarios', { nome, email, telefone })
            setNome('')
            setEmail('')
            setTelefone('')
            setMensagem('')
        } catch (error) {
            console.log('Erro ao cadastrar usuário: ', error)
            setErro('Não foi possível cadastrar no momento.')
        }
    }


    //Formulario HTML
    return (
        <div>
            <h1>Cadastrar Cliente</h1>
            <p>Preencha os campos abixo:</p>

            <form onSubmit={cadastrarCliente}>
                <label htmlfor="nome">Nome completo</label>
                <input
                    type='text'
                    id='nome'
                    onChange={event => setNome(event.target.value)}
                    planceholder='Ex.: Ana Silva'
                    required
                    value={nome}
                />

                <label htmlfor="email">E-mail</label>
                <input
                    type='text'
                    id='email'
                    onChange={event => setEmail(event.target.value)}
                planceholder='Ex.: ana@email.com'
                required
                value={email}
                   />

                <label htmlfor="telefone">Telefone</label>
                <input
                    type='text'
                    id='telefone'
                    onChange={event => setTelefone(event.target.value)}
                planceholder='Ex.: 71 98946-4547'
                required
                value={telefone}
                   />

                <button type='submit'>Cadastrar</button>
            </form>
        </div>
    )
}