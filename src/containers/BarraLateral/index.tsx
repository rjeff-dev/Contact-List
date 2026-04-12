import BotaoAdc from '../../components/BotaoAdd'
import Contatos from '../../components/FiltroContatos'
import * as S from './styles'

const BarraLateral = () => (
  <S.Aside>
    <S.Header>Contatos</S.Header>

    <S.TopArea>
      <S.Campo placeholder="Buscar..." />
      <BotaoAdc />
    </S.TopArea>

    <S.ListaContatos>
      <Contatos
        nome="🖤 Roberto Jefferson †"
        email="jeff_xd00@hotmail.com"
        telefone="85991199258"
      />

      <Contatos
        nome="💜 Ayrlany Kessia"
        email="Ayrlany@email.com"
        telefone="85984624259"
        $ativo
      />

      <Contatos nome="Jolyne" email="Jolyne@email.com" />
      <Contatos nome="👨‍👩‍👧 Sophie" email="Sophie@email.com" />
      <Contatos nome="👨‍👩‍👦 Noah" email="Noah@email.com" />
      <Contatos nome="👨‍👩‍👦 Theo" email="Theo@email.com" />
      <Contatos nome="👨‍👩‍👦 Simon" email="Simon@email.com" />
    </S.ListaContatos>
  </S.Aside>
)

export default BarraLateral
