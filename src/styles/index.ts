import styled, { createGlobalStyle } from 'styled-components'

export type styledProps = {
  ativo?: boolean
}

const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Lobster Two", sans-serif;
  }
`

export const Container = styled.div`
  display: grid;
  grid-template-columns: 320px auto;
  background-color: #161414;
`

export default EstiloGlobal
