import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Container = styled.div`
  width: 100%;
  max-width: 900px;
  margin-bottom: 30px;

  display: flex;
  flex-direction: column;
  gap: 40px;
`

export const Nome = styled.h2`
  font-size: 28px;
  color: ${variaveis.primaria};
`

export const Bloco = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const Label = styled.span`
  font-size: 13px;
  color: ${variaveis.cinzaClaro};
`

export const Valor = styled.span`
  font-size: 16px;
  color: ${variaveis.branco};
`

export const Acoes = styled.div`
  margin-top: 30px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  border-bottom: 1px solid ${variaveis.primaria};
`

export const Favorito = styled.label`
  display: flex;
  gap: 6px;
  color: ${variaveis.branco};
`

export const Botoes = styled.div`
  display: flex;
  gap: 12px;
`

// 🔹 BOTÃO BASE
export const Botao = styled.button`
  padding: 8px 12px;
  border-radius: 8px;
  border: none;
  cursor: pointer;

  font-size: 12px;
  font-weight: bold;

  color: ${variaveis.branco};
  background-color: ${variaveis.botaoPrimario};
`

export const BotaoSalvar = styled(Botao)`
  background-color: ${variaveis.botaoSalvar};
`

export const BotaoCancelarRemover = styled(Botao)`
  background-color: ${variaveis.botaoPerigo};
`
