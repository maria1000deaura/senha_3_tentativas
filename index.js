const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

let tentativas = 0;
const senhaCorreta = "1234";

console.log("=== Sistema de Login ===\n");

function tentarSenha() {
  readline.question("Digite a senha: ", (senha) => {
    tentativas++;

    if (senha === senhaCorreta) {
      console.log("\n✅ Acesso liberado!");
      readline.close();
      return;
    }

    if (tentativas < 3) {
      console.log(`❌ Senha errada! Tentativa ${tentativas}/3`);
      tentarSenha();
    } else {
      console.log("\n❌ Conta bloqueada após 3 tentativas!");
      readline.close();
    }
  });
}

tentarSenha();