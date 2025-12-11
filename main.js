// Classe Heroi que representa um herói de aventura
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo.toLowerCase(); // padroniza para minúsculas
  }

  // Método atacar que exibe a mensagem personalizada conforme o tipo do herói
  atacar() {
    let ataque = "";

    // Estrutura de decisão para definir o ataque conforme o tipo
    switch (this.tipo) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque desconhecido"; // caso o tipo não seja reconhecido
    }

    // Exibe a mensagem final no formato solicitado
    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}

// ==================== Exemplos de uso (pode testar com qualquer herói!) ===

// Criando heróis
const gandalf = new Heroi("Gandalf", 2000, "mago");
const conan = new Heroi("Conan", 35, "guerreiro");
const bruce = new Heroi("Bruce Lee", 32, "monge");
const naruto = new Heroi("Naruto", 17, "ninja");

// Chamando o método atacar
gandalf.atacar(); // O mago atacou usando magia
conan.atacar(); // O guerreiro atacou usando espada
bruce.atacar(); // O monge atacou usando artes marciais
naruto.atacar(); // O ninja atacou usando shuriken
