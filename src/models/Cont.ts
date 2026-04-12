class Contato {
  constructor(
    public nome: string,
    public telefone: string,
    public email: string,
    public id: number,
    public favorito?: boolean
  ) {}
}

export default Contato
