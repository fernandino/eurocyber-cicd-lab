# CI/CD explicado: o laboratório

Laboratório de aula do canal **Fernandino Fernandes | EuroCyber** (`@eurocyber`) no YouTube. Uma loja de ingressos com uma função, um teste e um bug inofensivo. O mesmo bug passa por versões cada vez melhores do pipeline, e o histórico deste repositório mostra o que cada versão deixou passar.

> Isto é material de ensino do canal. Não é um produto e não deve ser usado como modelo completo de segurança.

| Arquivo | O que faz |
| --- | --- |
| `price.js` | Calcula o preço de um ingresso depois do cupom |
| `price.bug.js` | O bug da aula: a linha "mais limpa" que esquece de dividir por 100 |
| `price.test.js` | Um teste: cupom de 10% em um ingresso de 100 deixa 90 |
| `deploy.sh` | Deploy de aula: mostra o preço e não publica nada |

## Segurança

- Não há segredo, credencial, malware nem ferramenta de ataque aqui. O "bug" é uma conta errada.
- Nenhuma nuvem e nenhum serviço externo é usado. Tudo acontece dentro do GitHub.
- Regras gerais do canal: [SAFETY.md do repositório principal](https://github.com/fernandino/eurocyber/blob/main/SAFETY.md).

## Licença

MIT, ver [LICENSE](LICENSE).
