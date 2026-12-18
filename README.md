# Racha da Viagem

Aplicação para dividir os gastos de uma viagem entre amigos. Você lança quem pagou o quê e o sistema calcula o saldo de cada pessoa e a lista de transferências para acertar as contas, com poucas transações.

O projeto implementa o mesmo algoritmo de acerto de contas em **C**, **Java** e **JavaScript**, com resultados idênticos, e tem uma interface web para usar no navegador.

![Tela do Racha da Viagem](docs/tela.png)

## Funcionalidades

- Cadastro dos amigos da viagem (até 20 pessoas)
- Lançamento de gastos com descrição, valor, categoria, quem pagou e entre quem dividir
- Gastos que envolvem só parte do grupo (por exemplo, um Uber de duas pessoas)
- Saldo de cada pessoa (a receber ou a pagar)
- Lista de transferências que zera todas as dívidas
- Total gasto por categoria
- Valores tratados em centavos (números inteiros), sem erros de arredondamento

## Como o algoritmo funciona

1. **Saldos:** para cada gasto, o valor é dividido entre os participantes. Os centavos que sobram da divisão são distribuídos um a um entre os primeiros participantes. O saldo de cada pessoa é o que ela pagou menos o que deveria ter pago.
2. **Transferências:** enquanto houver saldo diferente de zero, a pessoa que mais deve paga à pessoa que mais tem a receber, no valor do menor entre os dois saldos.

Essa abordagem gulosa gera no máximo n−1 transferências para n pessoas. Ela não garante o menor número possível de transferências em todos os casos, porque esse problema é mais difícil (está relacionado ao problema da partição de subconjuntos), mas o resultado é simples e muito bom na prática.

## Estrutura do projeto

```
racha-da-viagem/
├── frontend/       # Interface web (HTML, CSS e JavaScript)
├── core-c/         # Algoritmo em C, com programa de teste no terminal
├── backend-java/   # Algoritmo em Java, com programa de teste no terminal
└── README.md
```

## Como executar

### Interface web

Abra `frontend/index.html` no navegador (ou use a extensão Live Server do VS Code). Clique em **Carregar exemplo** e depois em **Calcular acerto** para ver um cenário pronto.

### Versão em C

Requer o compilador `gcc`.

```powershell
gcc -Wall -Wextra core-c\acerto.c core-c\main.c -o core-c\acerto.exe
.\core-c\acerto.exe
```

### Versão em Java

Requer o JDK 21 ou superior.

```powershell
javac -d backend-java\out backend-java\Acerto.java backend-java\Main.java
java -cp backend-java\out Main
```

### Resultado esperado (C e Java)

Com o cenário de exemplo (Ana, Bia, Caio e Duda), as duas versões imprimem:

```
Saldos:
  Ana: R$ 530,00
  Bia: -R$ 190,00
  Caio: -R$ 252,50
  Duda: -R$ 87,50

Transferencias:
  Caio paga R$ 252,50 para Ana
  Bia paga R$ 190,00 para Ana
  Duda paga R$ 87,50 para Ana
```

## Tecnologias

- C (gcc)
- Java 21
- HTML, CSS e JavaScript

## Status e próximas etapas

- [x] Algoritmo em C
- [x] Algoritmo em Java
- [x] Interface web com o algoritmo em JavaScript
- [ ] Executar o código em C no navegador via WebAssembly
- [ ] API REST em Java para a interface consumir
- [ ] Comparação de tempo de execução entre C, Java e JavaScript na interface
- [ ] Publicação online

## Autor

Rayssa — [GitHub](https://github.com/RayssaViana)