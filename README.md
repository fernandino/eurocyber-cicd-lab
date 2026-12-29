# CI/CD explicado: o laboratório

Laboratório de aula do canal **Fernandino Fernandes | EuroCyber** (`@eurocyber`) no YouTube. Uma loja de ingressos com uma função, dois testes e um bug inofensivo. O mesmo bug passa por versões cada vez melhores do pipeline, e o histórico deste repositório mostra o que cada versão deixou passar.

> Isto é material de ensino. Não é um produto e não deve ser usado como modelo completo de segurança.

## Arquivos

| Arquivo | O que faz |
| --- | --- |
| `price.js` | Calcula o preço de um ingresso depois do cupom |
| `price.bug.js` | O bug da aula: a linha "mais limpa" que esquece de dividir por 100 |
| `price.test.js` | Dois testes: com cupom de 10% e sem cupom |
| `deploy.sh` | Deploy de aula: mostra o preço e não publica nada |
| `.github/workflows/ci.yml` | O pipeline da aula: test, package, deploy |
| `.github/workflows/key-ring.yml` | Um job que só pode ler tenta escrever e é recusado |
| `.github/workflows/label-demo.yml` | A mesma action chamada por tag e por commit |
| `.github/workflows/signed-package.yml` | Pacote com checksum e com attestation assinada |
| `.github/workflows/job-identity.yml` | Mostra os claims do token OIDC do job, nunca o token |

## O que o histórico mostra

| Versão | O que entrou de novo | O que aconteceu com o bug |
| --- | --- | --- |
| v0 | Nada: push direto | Entrou em `main` |
| v1 | Um robô publica cada push | Foi direto para o deploy de aula |
| v2 | Um teste | Ficou vermelho, não foi publicado, mas entrou em `main` |
| v3 | Pull request, check obrigatório e aprovação | Merge recusado pelo GitHub |
| v4 | Pacote com checksum e attestation | Um byte a mais no pacote e a verificação falha |
| v5 | Environment com aprovação de uma pessoa | Teste vermelho: package e deploy não rodam |
| v6 | Revert pelo mesmo caminho | Um segundo bug passa em todos os testes e é desfeito |

O pull request 3 merece atenção: ele levava o bug e desligava o teste, e o GitHub aceitou o merge, porque um check pulado conta como aprovado. O pull request 6 desfaz isso.

## Limites

- Uma conta só. Por isso não há aqui a aprovação de uma segunda pessoa, e o deploy foi aprovado pela mesma conta que fez a mudança.
- As regras de `main` foram afrouxadas durante a gravação, para a aula poder seguir com uma conta. Hoje pedem pull request, uma aprovação, code owner e o check `test`.
- `label-demo.yml` não roda mais por tag: o repositório agora exige commit completo.
- `DEMO_STORED_KEY` é um valor inventado e não abre nada.

## Segurança

- Não há credencial real, malware nem ferramenta de ataque aqui. O "bug" é uma conta errada.
- Nenhuma nuvem é usada e o deploy não publica nada.
- Regras gerais do canal: [SAFETY.md do repositório principal](https://github.com/fernandino/eurocyber/blob/main/SAFETY.md).

## Licença

MIT, ver [LICENSE](LICENSE).
