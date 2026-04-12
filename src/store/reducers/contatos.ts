import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contato from '../../models/Cont'

// 🔹 tipando o state
type ContatosState = {
  itens: Contato[]
}

const initialState: ContatosState = {
  itens: [
    new Contato('Jeff', '85991199258', 'jeff@email.com', 1),
    new Contato('Kessia', '85984624259', 'Kessia@email.com', 2),
    new Contato('Sophie', '85991199258', 'sophie@email.com', 3)
  ]
}

const contatoSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter(
        (contato) => contato.id !== action.payload
      )
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const index = state.itens.findIndex((c) => c.id === action.payload.id)

      if (index >= 0) {
        state.itens[index] = action.payload
      }
    },
    cadastrar: (state, action: PayloadAction<Contato>) => {
      state.itens.push(action.payload)
    }
  }
})

export const { remover, editar, cadastrar } = contatoSlice.actions

export default contatoSlice.reducer
