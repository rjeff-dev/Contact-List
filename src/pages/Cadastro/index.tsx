import { useState } from 'react' // Hook do React para criar estados (dados dinâmicos)
import { useDispatch } from 'react-redux' // Permite enviar dados para o Redux
import { useNavigate } from 'react-router-dom' // Permite mudar de página (rota)

import * as S from './styles' // Importa os estilos (styled-components)
import { cadastrar } from '../../store/reducers/contatos' // Action que adiciona contato no Redux

const Cadastro = () => {
  // 🔹 Função que dispara ações no Redux
  const dispatch = useDispatch()

  // 🔹 Função para navegar entre páginas
  const navigate = useNavigate()

  // 🔹 Estados do formulário (controlam os inputs)
  const [nome, setNome] = useState('') // guarda o nome digitado
  const [email, setEmail] = useState('') // guarda o email digitado
  const [telefone, setTelefone] = useState('') // guarda o telefone SEM máscara

  // 🔹 Função que aplica máscara visual no telefone
  const aplicarMascara = (valor: string) => {
    return valor
      .replace(/\D/g, '') // remove tudo que não for número
      .replace(/^(\d{2})(\d)/g, '($1) $2') // adiciona DDD → (85)
      .replace(/(\d{5})(\d)/, '$1-$2') // adiciona hífen → 99999-9999
      .slice(0, 15) // limita o tamanho máximo do input
  }

  // 🔹 Função que remove a máscara (deixa só números)
  const limpar = (valor: string) => {
    return valor.replace(/\D/g, '') // remove tudo que não for número
  }

  // 🔹 Função executada quando o formulário é enviado
  const salvar = (e: React.FormEvent) => {
    e.preventDefault() // impede o reload da página

    // 🔥 Validação básica (evita enviar vazio)
    if (!nome || !email || telefone.length < 11) {
      alert('Preencha todos os campos corretamente')
      return
    }

    // 🔥 Dispara ação para salvar no Redux
    dispatch(
      cadastrar({
        id: Date.now(), // cria um ID único baseado no tempo
        nome, // pega valor do estado
        email, // pega valor do estado
        telefone: limpar(telefone), // salva telefone sem máscara
        favorito: false // novo contato começa como não favorito
      })
    )

    // 🔥 Após salvar, volta para a tela principal
    navigate('/')
  }

  return (
    <S.Container>
      {' '}
      {/* Container principal da página */}
      <S.Titulo>Novo contato</S.Titulo> {/* Título da página */}
      {/* 🔹 Formulário */}
      <form onSubmit={salvar}>
        {/* 🔹 CAMPO NOME */}
        <S.Campo>
          <label htmlFor="nome">Nome</label> {/* Label conectada ao input */}
          <input
            id="nome" // conecta com a label
            type="text"
            value={nome} // valor controlado pelo estado
            onChange={(e) => setNome(e.target.value)} // atualiza estado ao digitar
            placeholder="Digite o nome"
            required // campo obrigatório
          />
        </S.Campo>

        {/* 🔹 CAMPO EMAIL */}
        <S.Campo>
          <label htmlFor="email">Email</label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite o email"
            required
          />
        </S.Campo>

        {/* 🔹 CAMPO TELEFONE */}
        <S.Campo>
          <label htmlFor="telefone">Telefone</label>

          <input
            id="telefone"
            type="text"
            // 🔥 Mostra o valor com máscara (visual)
            value={aplicarMascara(telefone)}
            // 🔥 Salva no estado sem máscara
            onChange={(e) => setTelefone(limpar(e.target.value))}
            placeholder="(85) 99999-9999"
            required
          />
        </S.Campo>

        {/* 🔹 BOTÃO */}
        <S.BotaoSalvar type="submit">Salvar</S.BotaoSalvar>
      </form>
    </S.Container>
  )
}

export default Cadastro
