import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'

import * as S from './styles'
import { remover, editar } from '../../store/reducers/contatos' // 🔥 corrigido (antes editar estava comentado)

import Contato from '../../models/Cont'

type Props = Contato

// 🔹 máscara para exibição
const aplicarMascaraTelefone = (valor: string) => {
  return valor
    .replace(/\D/g, '')
    .replace(/^(\d{2})(\d)/g, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')
    .slice(0, 15)
}

// 🔥 NOVO: salva só números (padrão profissional)
const limparTelefone = (valor: string) => {
  return valor.replace(/\D/g, '')
}

const formatPhone = (phone: string) =>
  phone.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')

const ContatoDetalhe = ({ nome, email, telefone, favorito, id }: Props) => {
  const dispatch = useDispatch()

  const [estaEditando, setEstaEditando] = useState(false)
  const [isFavorito, setIsFavorito] = useState(!!favorito)

  const [nomeEdit, setNomeEdit] = useState(nome)
  const [emailEdit, setEmailEdit] = useState(email)
  const [telefoneEdit, setTelefoneEdit] = useState(telefone || '')

  // 🔥 CORREÇÃO:
  // antes o state não atualizava após salvar no Redux
  // agora sincroniza sempre que os dados mudarem
  useEffect(() => {
    setNomeEdit(nome)
    setEmailEdit(email)
    setTelefoneEdit(telefone || '')
    setIsFavorito(!!favorito)
  }, [nome, email, telefone, favorito])

  // 🔥 FUNÇÕES FORA DO RETURN (melhor prática)

  const ativarEdicao = () => {
    setEstaEditando(true)
  }

  const cancelarEdicao = () => {
    setEstaEditando(false)

    // 🔥 volta valores originais
    setNomeEdit(nome)
    setEmailEdit(email)
    setTelefoneEdit(telefone || '')
    setIsFavorito(!!favorito)
  }

  const salvarContato = () => {
    dispatch(
      editar({
        id,
        nome: nomeEdit,
        email: emailEdit,
        telefone: telefoneEdit, // 🔥 agora vai limpo (sem máscara)
        favorito: isFavorito
      })
    )

    setEstaEditando(false)
  }

  const removerContato = () => {
    dispatch(remover(id))
  }

  return (
    <S.Container>
      {/* 🔹 NOME */}
      {estaEditando ? (
        <input value={nomeEdit} onChange={(e) => setNomeEdit(e.target.value)} />
      ) : (
        <S.Nome>{nome}</S.Nome>
      )}
      <S.Bloco>
        <S.Label>Telefone</S.Label>

        {estaEditando ? (
          <input
            value={aplicarMascaraTelefone(telefoneEdit)}
            onChange={(e) => setTelefoneEdit(limparTelefone(e.target.value))}
          />
        ) : (
          <S.Valor>
            {/* 🔥 fallback para evitar vazio */}
            {telefone ? formatPhone(telefone) : 'Não informado'}
          </S.Valor>
        )}
      </S.Bloco>

      {/* 🔹 EMAIL */}
      <S.Bloco>
        <S.Label>Email</S.Label>

        {estaEditando ? (
          <input
            value={emailEdit}
            onChange={(e) => setEmailEdit(e.target.value)}
          />
        ) : (
          <S.Valor>{email}</S.Valor>
        )}
      </S.Bloco>

      <S.Acoes>
        <S.Favorito>
          <input
            type="checkbox"
            checked={isFavorito}
            onChange={() => setIsFavorito(!isFavorito)}
            disabled={!estaEditando}
          />
          Favorito
        </S.Favorito>

        <S.Botoes>
          {estaEditando ? (
            <>
              <S.BotaoSalvar onClick={salvarContato}>✅ Salvar</S.BotaoSalvar>

              <S.BotaoCancelarRemover onClick={cancelarEdicao}>
                ❌ Cancelar
              </S.BotaoCancelarRemover>
            </>
          ) : (
            <>
              <S.Botao onClick={ativarEdicao}>✏️ Editar</S.Botao>

              <S.BotaoCancelarRemover onClick={removerContato}>
                🗑️ Remover
              </S.BotaoCancelarRemover>
            </>
          )}
        </S.Botoes>
      </S.Acoes>
    </S.Container>
  )
}

export default ContatoDetalhe
