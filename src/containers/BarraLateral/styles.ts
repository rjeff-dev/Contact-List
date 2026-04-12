import styled from 'styled-components'

export const Aside = styled.aside`
  width: 360px;
  height: 100vh;

  display: flex;
  flex-direction: column;

  background: linear-gradient(180deg, #3a0066, #1a001f);
  border-right: 1px solid rgba(0, 255, 255, 0.2);
`

export const Header = styled.div`
  padding: 16px;
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  font-family: 'Lobster Two', sans-serif;
`

export const TopArea = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const Campo = styled.input`
  padding: 10px;
  border-radius: 8px;
  border: none;

  background: rgba(255, 255, 255, 0.1);
  color: #fff;

  &::placeholder {
    color: rgba(255, 255, 255, 0.5);
  }
`

export const Botao = styled.button`
  padding: 10px;
  border-radius: 8px;
  border: none;

  background: #00ffff;
  color: #000;
  font-weight: bold;

  cursor: pointer;
`

export const ListaContatos = styled.div`
  flex: 1;
  padding: 10px;

  display: flex;
  flex-direction: column;
  gap: 10px;

  overflow-y: auto;
`
