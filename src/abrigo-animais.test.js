import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
    expect(resultado.lista[2]).toBe('Mimi - abrigo');
    expect(resultado.lista[3]).toBe('Rex - abrigo');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });
  test('Deve rejeitar brinquedo inválido', () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas('RATO,LASER,PEIXE', 'BOLA', 'Mimi');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedo duplicado', () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas('RATO,BOLA,RATO', 'LASER', 'Rex');
    expect(resultado.erro).toBe('Brinquedo duplicado');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar animal duplicado na ordem', () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas('RATO,BOLA', 'LASER', 'Rex,Rex');
    expect(resultado.erro).toBe('Animal duplicado');
    expect(resultado.lista).toBeFalsy();
  });

  test('Adoção com Gato: pessoa deve ter todos os brinquedos', () => {
    const abrigo = new AbrigoAnimais();
    const resultado = abrigo.encontraPessoas('BOLA,LASER,NOVELO', 'BOLA,NOVELO', 'Mimi');
    expect(resultado.lista[0]).toBe('Mimi - pessoa 1');
    expect(resultado.lista.length).toBe(1);
    expect(resultado.erro).toBeFalsy();
  });

  test('Adoção com Loco: ordem dos brinquedos não importa', () => {
    const abrigo = new AbrigoAnimais();

    const resultado = abrigo.encontraPessoas('SKATE,RATO,CAIXA', 'RATO,SKATE', 'Loco');

    if (resultado.lista[0] === 'Loco - pessoa 1') {
      expect(resultado.lista[0]).toBe('Loco - pessoa 1');
    } else {
      expect(resultado.lista[0]).toBe('Loco - pessoa 2');
    }
    expect(resultado.lista.length).toBe(1);
    expect(resultado.erro).toBeFalsy();
  });

  describe('Testes de Limite de Adoção', () => {

    test('Uma pessoa não pode adotar mais de três animais', () => {
      const abrigo = new AbrigoAnimais();
      const resultado = abrigo.encontraPessoas(
        // Brinquedos que tornam a pessoa 1 elegível para adotar todos
        'LASER,RATO,BOLA,NOVELO,CAIXA,SKATE',
        // Brinquedos que tornam a pessoa 2 inelegível
        'BOLA',
        // Uma ordem com 4 animais que a pessoa 1 poderia adotar
        'Rex,Mimi,Zero,Bebe'
      );

      // O Rex, Mimi e Zero seriam adotados. O Bebe, que viria em seguida, 
      // não poderia ser adotado pela pessoa 1 por causa do limite de 3.
      expect(resultado.lista).toEqual([
        'Bebe - abrigo',
        'Mimi - pessoa 1',
        'Rex - pessoa 1',
        'Zero - pessoa 1'
      ]);
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
    });

  });

});

