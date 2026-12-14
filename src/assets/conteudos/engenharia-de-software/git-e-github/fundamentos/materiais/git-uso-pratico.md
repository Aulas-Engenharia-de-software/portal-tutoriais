---
slug: "git-uso-pratico"
title: "Uso na prática — GitHub e terminal"
description: "Siga as telas ilustradas para criar um repositório e use clone, pull, commit, push e checkout para organizar e entregar seus trabalhos."
course: "Engenharia de Software"
discipline: "Git e GitHub"
module: "Prática de versionamento"
category: "Uso na prática"
type: "material"
resourceType: "guia"
tags: ["git", "github", "terminal", "clone", "commit", "push", "pull", "checkout"]
icon: "fas fa-terminal"
readingMinutes: 12
updatedAt: "2026-12-11"
order: 220
---

# Uso na prática — GitHub e terminal

**Já viu [Conceitos — Git e branches](/materiais/git-conceitos)?** Agora vamos criar `trabalho-arquitetura` e enviar uma entrega. As imagens abaixo são **simulações didáticas do GitHub**, com dados fictícios; a posição dos elementos pode variar na interface real. Clique nas imagens para ampliar.

## 1. Preparar o Git e o acesso

Instale o Git pelo [site oficial](https://git-scm.com/install/) e crie sua conta no [GitHub](https://github.com/). Abra um terminal — Git Bash, PowerShell ou o terminal do VS Code — e confira:

```bash
git --version
```

Configure uma vez a autoria dos commits, substituindo os exemplos pelos seus dados:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@example.com"
```

Isso identifica o autor, **não faz login**. Use um e-mail associado à sua conta ou o endereço `noreply` fornecido pelo GitHub. [Configuração do e-mail](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address).

Este roteiro usa HTTPS. Com o **Git Credential Manager** configurado, siga a autenticação solicitada, normalmente pelo navegador. A senha comum da conta não funciona como senha do Git por HTTPS. Se sua configuração exigir um token, use-o somente no campo de autenticação; não o coloque na URL nem nos arquivos. Em computador compartilhado, não deixe credenciais para outros usuários. [Como configurar o acesso](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git).

## 2. Criar o repositório no GitHub

No menu de criação, escolha **New repository**. Neste exercício, você criará um repositório novo com README, que fornece o primeiro commit.

![Simulação do GitHub: informe o proprietário e o nome trabalho-arquitetura, escolha a visibilidade, inclua um README e use Create repository.](/images/git-github/github-criar.svg)

1. Use sua conta como **Owner** e `trabalho-arquitetura` como nome.
2. Escolha **Public** ou **Private** conforme a disciplina. Em um repositório privado, dê acesso ao professor para avaliar.
3. Inclua o **README** e conclua em **Create repository**.

O `README.md` apresenta o trabalho: título, integrantes, objetivo e instruções de execução. Se o projeto já tiver um repositório Git, continue nele; não crie outro histórico dentro da mesma pasta. [Criação de repositórios](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository).

## 3. Copiar a URL e usar git clone

Abra **Code → HTTPS** e copie a URL do repositório, como na simulação:

![Simulação do GitHub: na página do repositório, abra Code, selecione HTTPS e copie a URL de clonagem.](/images/git-github/github-clonar.svg)

No terminal, entre na pasta onde guarda seus projetos. Troque `SEU-USUARIO` pelo proprietário mostrado na URL:

```bash
git clone https://github.com/SEU-USUARIO/trabalho-arquitetura.git
cd trabalho-arquitetura
git status
```

**`clone`** cria a cópia local e configura o remoto `origin`. **`cd`** entra na pasta. Execute os próximos comandos dentro dela. **`status`** mostra a branch e as mudanças pendentes. [Clonar um repositório](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository).

O exemplo usa `main`. Se o projeto tiver outra branch padrão, adapte o nome; não renomeie a branch da equipe para seguir o roteiro.

## 4. Enviar os arquivos: add, commit e push

Edite o README e copie para a pasta clonada os arquivos necessários do trabalho. Não copie outra pasta `.git`. Crie um `.gitignore` adequado ao projeto antes de selecionar arquivos; por exemplo:

```text
.env
node_modules/
dist/
target/
```

Não envie credenciais, dependências baixadas ou arquivos gerados desnecessários. O `.gitignore` não deixa de rastrear arquivos já versionados. Se publicar uma credencial, revogue-a: removê-la do arquivo atual não a elimina do histórico. [Sobre gitignore](https://git-scm.com/docs/gitignore).

Confira e prepare os arquivos. Este exemplo pressupõe que você criou ou alterou o README e o `.gitignore`:

```bash
git status
git add README.md .gitignore
git status
git commit -m "Documenta o trabalho e suas instruções"
git push origin main
```

- **`add`** seleciona o conteúdo do próximo commit. Acrescente os demais caminhos do trabalho, como `git add src/`, se essa pasta existir. `git add .` seleciona as mudanças sob a pasta atual: confira antes de usá-lo.
- **`commit`** registra a versão no computador; `-m` define sua mensagem.
- **`push`** envia commits ao remoto. Arquivos sem commit não são enviados. O envio direto à `main` exige permissão; se ela for protegida, use uma branch e um PR.

Volte ao GitHub e confira a branch, os arquivos e o último commit. A simulação mostra uma entrega que já foi enviada:

![Simulação do GitHub após o push: main selecionada, último commit visível e arquivos do trabalho na lista. Confira esses três pontos antes de entregar.](/images/git-github/github-conferir.svg)

**Salvar → adicionar → fazer commit → enviar.** Se editar novamente após o `add`, prepare a nova alteração antes de fazer commit. Referências: [git add](https://git-scm.com/docs/git-add), [git commit](https://git-scm.com/docs/git-commit) e [git push](https://git-scm.com/docs/git-push).

## 5. Continuar o trabalho: pull e checkout

Antes de começar outra sessão, confira que não há alterações locais pendentes, selecione a branch e atualize:

```bash
git status
git checkout main
git pull --ff-only origin main
```

**`checkout main`** troca para uma branch existente. **`pull`** busca e integra alterações do remoto à branch atual. `--ff-only` permite uma atualização linear e interrompe se os históricos divergiram. Se houver mudanças locais, registre o que estiver pronto antes de trocar de branch. Se a atualização for recusada, peça orientação; não apague o projeto nem force o envio. [git pull](https://git-scm.com/docs/git-pull).

Para uma tarefa separada, parta da `main` atualizada:

```bash
git checkout -b feature/relatorio
```

O `-b` **cria e seleciona** a branch. Para voltar a uma branch que já existe, use `git checkout feature/relatorio`, sem `-b`. Agora edite o README, acrescentando os resultados do trabalho, e envie:

```bash
git add README.md
git commit -m "Documenta os resultados do trabalho"
git push -u origin feature/relatorio
```

O `-u` associa a branch local à remota. Nos próximos envios nessa branch, você pode usar `git push`; para atualizar, `git pull --ff-only`. O fluxo diário é **atualizar → editar e testar → add → commit → push**. [git checkout](https://git-scm.com/docs/git-checkout).

## 6. Revisar, integrar e entregar

No GitHub, abra um **pull request**. Para este exercício, use `main` como **base** (destino) e `feature/relatorio` como **compare** (origem):

![Simulação de pull request no GitHub: a mudança vem de feature/relatorio e será proposta para main. Confira base, compare, descrição e arquivos antes de criar o pedido.](/images/git-github/github-pull-request.svg)

Descreva a mudança, confira os arquivos e siga a revisão combinada. Após aprovação, conclua o merge se tiver permissão. Em um grupo que adota `develop`, o destino e a base da tarefa podem ser essa branch; siga a organização da equipe. [Criar um pull request](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request).

Depois da integração:

```bash
git checkout main
git pull --ff-only origin main
```

**PR não é `git pull`:** o PR propõe uma integração na plataforma; `pull` atualiza sua cópia local.

Antes de entregar, confira os arquivos na branch avaliada, o README, as instruções de execução e o acesso do professor. Envie o link pelo canal da disciplina. Se o trabalho exigir PR, confirme que ele foi integrado ao destino combinado.

<details>
<summary>Consulta rápida: qual comando usar?</summary>

| Objetivo | Comando de exemplo |
| --- | --- |
| Baixar pela primeira vez | `git clone URL-HTTPS-DO-REPOSITORIO` |
| Conferir estado e branch | `git status` |
| Atualizar a main, estando nela | `git pull --ff-only origin main` |
| Preparar um arquivo | `git add README.md` |
| Registrar uma versão local | `git commit -m "Descreve a mudança"` |
| Enviar a main | `git push origin main` |
| Trocar de branch | `git checkout main` |
| Criar e selecionar uma branch | `git checkout -b feature/relatorio` |
| Publicar a nova branch | `git push -u origin feature/relatorio` |

</details>

<details>
<summary>Algo deu errado? Confira estas situações</summary>

| Situação | O que conferir |
| --- | --- |
| `not a git repository` | Entre com `cd` na pasta clonada. |
| `nothing to commit` | Salve no editor e confira `status`. Um histórico local limpo não garante que houve push. |
| Erro de autenticação ou acesso | Confira a conta, a URL, as permissões e a autenticação HTTPS. |
| Push rejeitado | Confira a branch e tente a atualização linear; se houver divergência, peça ajuda. |
| Checkout não encontra a branch | Confira o nome e se ela existe localmente ou é conhecida a partir do remoto. |
| Arquivos não aparecem no GitHub | Confira a branch selecionada e se commit e push terminaram com sucesso. |

</details>

**Para revisar os conceitos:** [Git, branches e os papéis de main, develop e homolog](/materiais/git-conceitos).
