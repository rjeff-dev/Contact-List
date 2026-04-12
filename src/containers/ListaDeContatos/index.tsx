import { useSelector } from 'react-redux'
import * as S from './styles'
import ContatoDetalhe from '../../components/ContatoDetalhe'
import { RootReducer } from '../../store'

const ListaDeContatos = () => {
  const contatos = useSelector((state: RootReducer) => state.contatos.itens)

  return (
    <S.Container>
      <S.Titulo>Detalhes do contato</S.Titulo>
      <ul>
        {contatos.map((c) => (
          <li key={c.id}>
            <ContatoDetalhe
              nome={c.nome}
              email={c.email}
              telefone={c.telefone}
              id={c.id}
              favorito={c.favorito}
            />
          </li>
        ))}
      </ul>
    </S.Container>
  )
}

export default ListaDeContatos
