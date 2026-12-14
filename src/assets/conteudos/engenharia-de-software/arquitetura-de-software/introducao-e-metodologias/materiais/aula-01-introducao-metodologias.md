---
slug: "aula-01-introducao-metodologias"
title: "Aula 01 — Introdução e metodologias"
description: "Apresenta a disciplina, a metodologia de avaliação, o papel da arquitetura de software e as responsabilidades do arquiteto na conexão entre tecnologia e negócio."
course: "Engenharia de Software"
discipline: "Arquitetura de Software"
module: "Introdução à Arquitetura"
category: "Aula 01"
type: "material"
resourceType: "slides"
externalUrl: "https://canva.link/knz2w9yzbbr1vsv"
provider: "Canva · Lucas Martins"
tags: ["introdução", "metodologia", "arquiteto de software", "fundamentos"]
icon: "fas fa-display"
readingMinutes: 16
updatedAt: "2026-12-09"
order: 110
---

# Aula 01 — Introdução e metodologias

Esta aula apresenta o contrato da disciplina e responde à pergunta que orienta todo o curso: **por que decisões de arquitetura importam antes, durante e depois da implementação?**

> Esta é a versão de estudo da aula. Os exemplos didáticos desenvolvem os conceitos dos slides, disponíveis no botão “Abrir slides da aula” no topo.

## O que você deve compreender

Ao final deste conteúdo, você deve conseguir:

- diferenciar arquitetura de software de uma simples escolha de tecnologia;
- relacionar decisões técnicas a objetivos e restrições do negócio;
- reconhecer as responsabilidades de um arquiteto de software;
- entender como atividades, comunicação e avaliação serão conduzidas na disciplina.

## O que é arquitetura de software

Arquitetura de software é a **estrutura de um sistema e o conjunto de decisões que orienta sua evolução**. Ela define componentes, responsabilidades, integrações e restrições importantes. Não é apenas um diagrama: é uma forma de manter tecnologia, pessoas e negócio olhando para a mesma direção.

<figure class="concept-figure">
  <figcaption>Imagem conceitual — a arquitetura conecta necessidades de negócio à solução construída.</figcaption>
  <div class="diagram-flow">
    <div class="diagram-node"><strong>Necessidade</strong><span>Problema, usuário e objetivo de negócio</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node emphasis"><strong>Decisões arquiteturais</strong><span>Estrutura, limites, tecnologias e qualidade</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node"><strong>Sistema</strong><span>Software operável, evolutivo e sustentável</span></div>
  </div>
</figure>

Uma arquitetura adequada ajuda a reduzir riscos, melhorar a comunicação e preservar opções. Isso significa permitir que o sistema evolua sem exigir uma reconstrução completa a cada mudança.

## Por que estudar arquitetura

### Exemplo didático: um sistema de vendas

Imagine que você precisa cadastrar produtos, controlar estoque, receber pagamentos e enviar confirmações. Antes de programar, algumas perguntas aparecem: quem calcula o preço? Quem confirma que há estoque? O que acontece se o pagamento funcionar, mas o envio do e-mail falhar?

Essas perguntas definem responsabilidades e relações entre componentes. Escolher uma linguagem ou framework é apenas uma parte do trabalho.

Suponha que o cálculo do desconto esteja diretamente na tela de compra. Quando a empresa criar um aplicativo móvel, será necessário compartilhar essa regra ou duplicá-la. Ao manter a política de desconto na lógica de negócio, site e aplicativo podem utilizar o mesmo comportamento.

Essa separação tem um custo inicial, mas protege uma mudança provável: adicionar canais de venda. A decisão precisa fazer sentido para o contexto; criar dezenas de camadas para um cadastro simples também pode dificultar a manutenção.

### Redução de riscos

Decisões estruturais tomadas cedo ajudam a identificar gargalos de desempenho, segurança, integração ou manutenção antes que se tornem caros.

### Comunicação

Modelos e padrões criam uma linguagem comum. Quando a equipe diz “MVC”, “CQRS” ou “arquitetura orientada a eventos”, o termo deve resumir responsabilidades e consequências conhecidas.

### Evolução e qualidade

Uma boa arquitetura não elimina mudanças. Ela torna a mudança **previsível**, mantendo o sistema testável, observável e adaptável.

<figure class="concept-figure compact-figure">
  <figcaption>Quatro resultados esperados de uma decisão arquitetural consciente.</figcaption>
  <div class="diagram-grid four-items">
    <div class="diagram-node"><strong>Manutenção</strong><span>Alterações localizadas</span></div>
    <div class="diagram-node"><strong>Escala</strong><span>Crescimento com intenção</span></div>
    <div class="diagram-node"><strong>Confiabilidade</strong><span>Falhas previstas e tratadas</span></div>
    <div class="diagram-node"><strong>Comunicação</strong><span>Decisões compreensíveis</span></div>
  </div>
</figure>

## O papel do arquiteto

O arquiteto não é apenas a pessoa que escolhe ferramentas. Sua função envolve:

1. **Definir uma visão técnica** alinhada aos objetivos do produto.
2. **Avaliar trade-offs** entre desempenho, custo, segurança, prazo e complexidade.
3. **Selecionar tecnologias** com critérios explícitos, evitando decisões por moda.
4. **Comunicar decisões** para equipes técnicas e stakeholders de negócio.
5. **Acompanhar a evolução** e revisar hipóteses quando o contexto muda.

> Arquitetura não é a busca por uma solução perfeita. É a escolha consciente da solução mais adequada para o contexto atual, preservando espaço para mudanças futuras.

## Como a disciplina será desenvolvida

O curso combina conceitos, discussão e trabalhos práticos. Os conteúdos avançam de padrões clássicos para arquiteturas distribuídas:

<figure class="concept-figure">
  <figcaption>Trilha de aprendizagem da disciplina.</figcaption>
  <div class="diagram-flow wrap-flow">
    <div class="diagram-node"><strong>Fundamentos</strong><span>Decisões e qualidade</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node"><strong>Padrões</strong><span>Layered, MVC, MVVM e CQRS</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node"><strong>Clean</strong><span>Domínio, portas e adaptadores</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node"><strong>Distribuídos</strong><span>Microsserviços e eventos</span></div>
  </div>
</figure>

As atividades e critérios de avaliação são comunicados pelo Classroom. A prática inclui análise de cenários, desenho de soluções e implementação de conceitos em código e serviços de nuvem. Alguns trabalhos exigem conhecimentos de GitHub. A disciplina também aborda princípios como SOLID, DRY e KISS e a comunicação de decisões técnicas.

### Avaliação e comunicação

Na apresentação desta aula, as entregas são previstas até 00:00, com desconto de 50% em atrasos e nota zerada após uma semana de atraso. O primeiro trimestre é dedicado à prática, sem provas; o segundo prevê uma prova de 30 a 40 pontos. Consulte o enunciado e o prazo específico de cada atividade no Classroom, onde também são publicados critérios, notas e materiais.

O contato coletivo deve ocorrer preferencialmente pelo líder da turma. Questões particulares podem ser encaminhadas por e-mail ao professor. Caso alguma situação extraordinária impeça sua participação ou entrega, comunique o problema para que ele possa ser acompanhado.

## Atividade de revisão

A atividade dos slides propõe apresentações em grupos. Escolha uma disciplina já cursada entre Banco de Dados, Programação Orientada a Objetos, Metodologias Ágeis, Gestão de Projetos e Interface Homem-Máquina. Apresente brevemente sua experiência e responda:

- qual é o conceito central dessa disciplina;
- onde esse conhecimento aparece em um ambiente corporativo;
- como ele influencia uma decisão de arquitetura;
- qual parte você ainda precisa revisar.

Diagramas, desenhos e mapas mentais podem apoiar a explicação. Depois, acesse o Classroom e responda ao formulário de autoavaliação indicado na aula.

## Verifique seu entendimento

1. No sistema de vendas, quais regras deveriam ser compartilhadas pelo site e pelo aplicativo?
2. O envio de e-mail deve impedir a conclusão de uma venda? Quais consequências sua escolha traz?
3. Como você explicaria essa decisão para uma pessoa do negócio sem citar frameworks?

**Roteiro de resposta:** preço e desconto devem ter uma definição coerente entre canais. A confirmação por e-mail pode ocorrer depois da venda, desde que haja acompanhamento e recuperação de falhas. A justificativa deve explicar efeitos para o cliente, o custo e a confiabilidade, além da implementação.

- Arquitetura de software é apenas a seleção de frameworks? **Não.** Ela inclui estrutura, responsabilidades, comunicação e atributos de qualidade.
- Toda decisão arquitetural é permanente? **Não.** Mas algumas são caras de reverter e precisam de mais evidências.
- O arquiteto trabalha isolado? **Não.** Comunicação e alinhamento fazem parte central do papel.

## Próximo passo

Continue na [Aula 02 — Padrões de arquitetura](/materiais/aula-02-padroes-arquitetura), comparando soluções e seus trade-offs.
