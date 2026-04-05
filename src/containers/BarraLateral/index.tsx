import Contatos from '../../components/FiltroContatos'
import * as S from './styles'

const BarraLateral = () => (
  <S.Aside>
    <S.Header>Contatos</S.Header>

    <S.TopArea>
      <S.Campo type="text" placeholder="Buscar..." />
      <S.Botao>+ Novo contato</S.Botao>
    </S.TopArea>

    <S.ListaContatos>
      <Contatos
        nome="🖤 Roberto Jefferson"
        email="jeff_xd00@hotmail.com"
        telefone="85991199258"
      />

      <Contatos
        nome="💜 Ayrlany Kessia"
        email="carlos@email.com"
        telefone="85984624259"
        ativo
      />

      <Contatos nome="👪 Sophie Jolyne " email="maria@email.com" />
    </S.ListaContatos>
  </S.Aside>
)

export default BarraLateral
