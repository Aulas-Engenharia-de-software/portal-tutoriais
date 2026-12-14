---
slug: "git-conceitos"
title: "Conceitos — Git e branches"
description: "Entenda o versionamento, visualize a separação de branches e conheça os papéis de main, develop e homolog em um fluxo de equipe."
course: "Engenharia de Software"
discipline: "Git e GitHub"
module: "Fundamentos de versionamento"
category: "Conceitos"
type: "material"
resourceType: "guia"
tags: ["git", "github", "branches", "main", "develop", "homolog", "versionamento"]
icon: "fas fa-code-branch"
readingMinutes: 8
updatedAt: "2026-12-11"
order: 210
---

# Conceitos — Git e branches

**Comece por aqui.** Antes dos comandos, entenda o problema que o Git resolve e como uma equipe organiza mudanças. Depois, siga para [Uso na prática — GitHub e terminal](/materiais/git-uso-pratico).

## 1. Git guarda o histórico; GitHub conecta a equipe

Imagine três pessoas editando `trabalho-final`, `trabalho-final-2` e `trabalho-final-agora-vai`. Qual arquivo vale? Quem corrigiu a conclusão?

O **Git** registra a evolução do projeto em commits: versões identificáveis, com autoria e mensagem. Ele funciona localmente, inclusive para registrar mudanças sem internet. O **GitHub** hospeda uma cópia compartilhada do repositório e oferece ferramentas de colaboração e revisão.

![Git no computador mantém arquivos e histórico local. GitHub hospeda o repositório compartilhado; push envia commits e pull atualiza a cópia local.](/images/git-github/local-remoto.svg)

Um **repositório** reúne arquivos e histórico. O local está no computador; o remoto está em um servidor, como o GitHub. `origin` é o nome normalmente dado ao remoto durante o clone.

Em empresas, projetos abertos e trabalhos acadêmicos, isso permite acompanhar a evolução, consultar versões anteriores e colaborar. **Salvar no editor, fazer commit e enviar ao GitHub são ações diferentes.** [Saiba mais sobre controle de versão](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control).

## 2. Por que criar uma branch?

A versão entregue funciona, mas Ana precisa melhorar o relatório. Ela cria `feature/relatorio`: uma linha de desenvolvimento que parte de um commit existente. Assim, pode registrar sua mudança sem alterar imediatamente a versão de referência.

![Um histórico comum se divide: main continua na versão aprovada, enquanto feature/relatorio recebe dois commits. Após revisão, um merge integra a mudança em main.](/images/git-github/branches-historico.svg)

Cada círculo representa um commit. Branches são referências para linhas de desenvolvimento, **não pastas que precisamos duplicar**. No desenho, `main` permanece na versão aprovada enquanto a tarefa evolui. O merge mostrado ao final incorpora a mudança depois da revisão.

Ao selecionar uma branch, o Git apresenta os arquivos daquela versão na pasta de trabalho. Mudanças ainda não registradas podem impedir a troca ou acompanhar você; por isso, sempre confira o estado dos arquivos antes de mudar. [Como branches funcionam](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell).

## 3. Main, develop e homolog: separar responsabilidades

Uma equipe pode precisar manter uma versão estável, integrar trabalho novo e validar uma entrega ao mesmo tempo. Um fluxo com essas três branches separa essas responsabilidades:

![Main representa a referência estável; develop integra funcionalidades; homolog mantém a versão candidata em validação. Cada branch responde a uma pergunta diferente.](/images/git-github/papeis-branches.svg)

- **`main`: o que está aprovado?** É a referência estável, frequentemente associada às versões de produção. Evita que trabalho inacabado entre diretamente na linha usada para entregas.
- **`develop`: o que está sendo preparado?** Recebe funcionalidades revisadas para testar como elas funcionam juntas. Permite continuar o desenvolvimento sem alterar a referência estável.
- **`homolog`: o que será validado agora?** Separa uma versão candidata para testes de aceitação, por exemplo pelo time de qualidade e pela área de negócio. Evita que novas funcionalidades mudem continuamente aquilo que está em avaliação.

**É uma convenção possível em empresas, não uma regra universal.** Git não cria `develop` ou `homolog` sozinho. Outras equipes usam `main` e branches curtas, como no [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow), ou adotam outras estratégias. [Exemplos de organização de branches](https://git-scm.com/book/en/v2/Git-Branching-Branching-Workflows).

## 4. Exemplo de uma entrega na empresa

Pense em uma loja virtual: a equipe está adicionando um cupom de desconto.

![A funcionalidade de cupom sai de uma branch de tarefa, é integrada em develop, passa por validação em homolog e só então chega à main. Outra tarefa pode continuar em develop enquanto a candidata é testada.](/images/git-github/fluxo-entrega.svg)

1. Uma branch `feature/cupom`, criada a partir da base combinada, concentra a tarefa.
2. Após revisão, a funcionalidade entra em `develop` e é testada com as demais mudanças.
3. A equipe seleciona uma versão candidata para `homolog`. O negócio confere valores, regras e comportamento.
4. Com a validação concluída, a versão é integrada à `main`, conforme o processo de liberação.

Se o desconto falhar, a equipe corrige e testa novamente; a versão ainda não está pronta para aprovação. Correções da candidata também precisam retornar às linhas de desenvolvimento relevantes para não reaparecerem como erros depois.

Enquanto isso, outra tarefa pode continuar em `develop`. **Novos commits não passam automaticamente para `homolog` ou `main`.** A equipe escolhe o que integrar e quando.

> Branch não é ambiente. Uma branch `homolog` não cria um servidor de testes; uma `main` não publica um sistema sozinha. A publicação depende de uma configuração separada, que pode usar uma branch como origem.

## 5. E no trabalho da disciplina?

Você pode começar com **`main` + uma branch por tarefa**. Use `develop` e `homolog` se o professor ou o grupo adotar esse fluxo; não é necessário criar etapas sem finalidade.

Um **pull request (PR)** propõe levar alterações de uma branch para outra. Nele, a equipe revisa os arquivos e decide se integra a mudança. Fazer push em uma branch não integra seu conteúdo à `main`.

**Confira se entendeu:** se o relatório foi enviado apenas para `feature/relatorio`, a `main` mudou? Não: falta a integração. E se existir uma branch `homolog`, já há um ambiente publicado? Também não: são coisas diferentes.

**Próximo tópico:** [Uso na prática — GitHub e terminal](/materiais/git-uso-pratico). Lá você vai criar um repositório e realizar uma entrega com os comandos básicos.
