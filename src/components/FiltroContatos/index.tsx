import * as S from './style'

export type Props = {
  ativo?: boolean
  nome: string
  email: string
  telefone?: string
  favorito?: boolean
}

// função para formatar telefone
const formatPhone = (phone: string) =>
  phone.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')

const Contatos = ({ ativo, nome, email, telefone }: Props) => {
  const infoSecundaria = telefone ? formatPhone(telefone) : email

  return (
    <S.UserProfile ativo={ativo}>
      <S.UserName ativo={ativo}>{nome}</S.UserName>

      <S.UserMeta ativo={ativo}>{infoSecundaria}</S.UserMeta>
    </S.UserProfile>
  )
}

export default Contatos
