import styled from 'styled-components'

export const Container = styled.main`
  height: 100vh;
  padding: 40px;
  width: 100%;

  display: flex;
  flex-direction: column;

  background: #0f172a;

  overflow-y: auto; /* 🔥 AQUI resolve o scroll */
`

export const Titulo = styled.h2`
  color: #fff;
  margin-bottom: 30px;
  font-family: 'Lobster Two', sans-serif;
`
