class AbrigoAnimais {
  // Dados dos animais e brinquedos, definidos como propriedades estáticas para fácil acesso
  static ANIMAIS = {
    "Rex": { especie: "Cão", brinquedosFavoritos: ["RATO", "BOLA"] },
    "Mimi": { especie: "Gato", brinquedosFavoritos: ["BOLA", "LASER"] },
    "Fofo": { especie: "Gato", brinquedosFavoritos: ["BOLA", "RATO", "LASER"] },
    "Zero": { especie: "Gato", brinquedosFavoritos: ["RATO", "BOLA"] },
    "Bola": { especie: "Cão", brinquedosFavoritos: ["CAIXA", "NOVELO"] },
    "Bebe": { especie: "Cão", brinquedosFavoritos: ["LASER", "RATO", "BOLA"] },
    "Loco": { especie: "Jabuti", brinquedosFavoritos: ["SKATE", "RATO"] }
  };

  static BRINQUEDOS_VALIDOS = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];

  // Função principal que encontra as pessoas para adoção
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    // map -> for (let i = 0; i < lista.length; i++) { b (valor) }
    // brinquedosPessoa1.split(',') -> 'BOLA,CAIXA ,RATO' -> ['BOLA', 'CAIXA' ...]
    // ['BOLA', 'CAIXA' ...].map(b => { })
    // trim() -> tira espaços dos elementos
    const listaDeBrinquedos1 = brinquedosPessoa1.split(',').map(b => b.trim());
    const listaDeBrinquedos2 = brinquedosPessoa2.split(',').map(b => b.trim());
    const animaisNaOrdem = ordemAnimais.split(',').map(a => a.trim());
    const resultadoLista = [];

    let animaisAdotadosPessoa1 = 0;
    let animaisAdotadosPessoa2 = 0;

    // Adoção: Verifica e atribui um animal a uma pessoa ou ao abrigo
    const decidirDono = (pessoa1PodeAdotar, pessoa2PodeAdotar) => {
        if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
            return 'abrigo';
        } else if (pessoa1PodeAdotar) {
            return 'pessoa 1';
        } else if (pessoa2PodeAdotar) {
            return 'pessoa 2';
        } else {
            return 'abrigo';
        }
    };

    // Validação: Checa se uma pessoa pode adotar um animal com base nos brinquedos
    const podeAdotar = (animal, brinquedosPessoa) => {
      if (!animal) {
        return false;
      }
      
      const brinquedosFavoritos = animal.brinquedosFavoritos;

      if (animal.especie === 'Gato') {
        return brinquedosFavoritos.every(brinquedo => brinquedosPessoa.includes(brinquedo));
      }

      if (animal.nome === 'Loco') {
        return brinquedosFavoritos.every(brinquedo => brinquedosPessoa.includes(brinquedo));
      }
      
      // Lógica para cães: a ordem dos brinquedos na lista da pessoa deve ser a mesma da lista do animal
      let indexBrinquedoPessoa = 0;
      for (const brinquedoFavorito of brinquedosFavoritos) {
        let encontrado = false;
        for (let i = indexBrinquedoPessoa; i < brinquedosPessoa.length; i++) {
          if (brinquedosPessoa[i] === brinquedoFavorito) {
            indexBrinquedoPessoa = i + 1;
            encontrado = true;
            break;
          }
        }
        if (!encontrado) {
          return false;
        }
      }
      return true;
    };

    // Validação de entrada: Checa por brinquedos duplicados ou inválidos
    const validarBrinquedos = (brinquedosArray) => {
      if (new Set(brinquedosArray).size !== brinquedosArray.length) {
        return { erro: 'Brinquedo duplicado' };
      }
      const todosValidos = brinquedosArray.every(brinquedo => 
        AbrigoAnimais.BRINQUEDOS_VALIDOS.includes(brinquedo)
      );
      if (!todosValidos) {
        return { erro: 'Brinquedo inválido' };
      }
      return { erro: false };
    };

    // Execução da validação de entrada
    if (validarBrinquedos(listaDeBrinquedos1).erro) {
      return { erro: validarBrinquedos(listaDeBrinquedos1).erro, lista: false };
    }

    if (validarBrinquedos(listaDeBrinquedos2).erro) {
      return { erro: validarBrinquedos(listaDeBrinquedos2).erro, lista: false };
    }

    // Validação de entrada: Checa por animais duplicados na lista de ordem
    if (new Set(animaisNaOrdem).size !== animaisNaOrdem.length) {
        return { erro: 'Animal duplicado', lista: false };
    }

    // Loop principal: Processa a lista de animais na ordem fornecida
    for (const animalNome of animaisNaOrdem) {
      const animal = AbrigoAnimais.ANIMAIS[animalNome];

      if (!animal) {
        return { erro: 'Animal inválido', lista: false };
      }

      const pessoa1Pode = podeAdotar(animal, listaDeBrinquedos1);
      const pessoa2Pode = podeAdotar(animal, listaDeBrinquedos2);
      const pessoa1TemVagas = animaisAdotadosPessoa1 < 3;
      const pessoa2TemVagas = animaisAdotadosPessoa2 < 3;

      const pessoa1PodeAdotar = pessoa1Pode && pessoa1TemVagas;
      const pessoa2PodeAdotar = pessoa2Pode && pessoa2TemVagas;

      const dono = decidirDono(pessoa1PodeAdotar, pessoa2PodeAdotar);

      resultadoLista.push(`${animalNome} - ${dono}`);

      if (dono === 'pessoa 1') {
        animaisAdotadosPessoa1++;
      } else if (dono === 'pessoa 2') {
        animaisAdotadosPessoa2++;
      }
    }

    resultadoLista.sort();

    return {
      lista: resultadoLista,
      erro: false
    };
  }
}

export { AbrigoAnimais as AbrigoAnimais };