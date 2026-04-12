import styled, { createGlobalStyle } from 'styled-components'

export type styledProps = {
  ativo?: boolean
}

const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Exo 2", sans-serif;
    list-style: none;
  }

  html, body, #root {
    width: 100%;
    height: 100%;
  }

  body {
    background: #0f172a;
    overflow: hidden; /* 🔥 remove qualquer scroll branco */
  }
`

export const Container = styled.div`
  width: 100vw; /* 🔥 FORÇA largura total */
  height: 100vh; /* 🔥 FORÇA altura total */

  display: grid;
  grid-template-columns: 360px 1fr;
`

export default EstiloGlobal
