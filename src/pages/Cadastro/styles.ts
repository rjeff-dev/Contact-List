import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Container = styled.main`
  padding: 40px;
  color: #fff;
`

export const Titulo = styled.h2`
  margin-bottom: 30px;
`

export const Campo = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;

  label {
    font-size: 13px;
    color: ${variaveis.cinzaClaro};
    margin-bottom: 5px;
  }

  input {
    padding: 10px;
    border-radius: 8px;
    border: none;
  }
`

export const BotaoSalvar = styled.button`
  padding: 10px;
  border-radius: 8px;
  border: none;

  font-weight: bold;

  background: ${variaveis.botaoSalvar};
  color: #fff;

  cursor: pointer;
`
