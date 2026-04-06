

export async function createItem (id,name, price, quantity) {
  return  {
    id : id,
    name ,
    price,
    quantity,
    partialValue() { 
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(this.price * this.quantity);
  }
  }
  }
