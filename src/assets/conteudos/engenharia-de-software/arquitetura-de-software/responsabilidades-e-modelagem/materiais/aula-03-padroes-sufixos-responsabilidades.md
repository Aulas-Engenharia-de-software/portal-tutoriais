---
slug: "aula-03-padroes-sufixos-responsabilidades"
title: "Aula 03 — Padrões, sufixos e responsabilidades"
description: "Organiza o papel de Controllers, DTOs, Services, objetos de negócio, Repositories e Entities, além de discutir modelos anêmicos, modelos ricos e o custo do overengineering."
course: "Engenharia de Software"
discipline: "Arquitetura de Software"
module: "Responsabilidades e Modelagem"
category: "Aula 03"
type: "material"
resourceType: "slides"
externalUrl: "https://canva.link/je2xbo245qavimj"
provider: "Canva · Lucas Martins"
tags: ["srp", "dto", "service", "repository", "modelo rico", "modelo anêmico"]
icon: "fas fa-display"
readingMinutes: 24
updatedAt: "2026-12-09"
order: 112
---

# Aula 03 — Padrões, sufixos e responsabilidades

Sufixos como `Controller`, `Service`, `DTO` e `Repository` não são exigências da linguagem. Eles formam uma **linguagem arquitetural compartilhada**: ao ler o nome de uma classe, a equipe deve compreender seu papel e seus limites.

## Responsabilidade única como guia

Ao final desta aula, você deve conseguir comparar o nome de uma classe com seu comportamento, separar protocolo, orquestração, domínio e persistência e justificar quando uma nova camada traz benefício.

Pense na analogia da cidade presente nos slides: placas ajudam a encontrar lugares, mas o funcionamento depende dos limites e regras de cada zona. Uma classe chamada `Service` ainda pode estar fazendo trabalho de Controller.

Pergunte quem chama a classe, qual decisão ela toma, que tecnologia conhece e quem pediria uma mudança. Essas respostas revelam sua responsabilidade real. Os sufixos compõem um vocabulário técnico; a linguagem ubíqua de DDD, por sua vez, expressa os conceitos do negócio compartilhados com os especialistas do domínio.

O Princípio da Responsabilidade Única não significa “uma classe com um único método”. Significa que cada componente deve possuir **um motivo coerente para mudar**.

<figure class="concept-figure">
  <figcaption>Fluxo de responsabilidades em uma aplicação corporativa.</figcaption>
  <div class="diagram-flow wrap-flow">
    <div class="diagram-node"><strong>Controller</strong><span>Recebe Request DTO e produz Response DTO</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node emphasis"><strong>Service + Domínio</strong><span>Orquestração e regras</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node"><strong>Repository</strong><span>Persistência</span></div>
  </div>
</figure>

## Modelo anêmico e modelo rico

### Modelo anêmico

Um modelo anêmico contém dados, getters e setters, mas quase nenhum comportamento. As regras acabam concentradas em Services ou Controllers.

**Riscos:** duplicação de lógica, entidades em estados inválidos, Services gigantes e baixo encapsulamento.

### Modelo rico

Um modelo rico protege seu estado e expressa intenções por métodos. Em vez de `setPreco(-10)`, o objeto pode oferecer `aplicarDesconto()` e validar suas invariantes.

<figure class="concept-figure">
  <figcaption>Comparação entre objeto passivo e objeto que protege o próprio estado.</figcaption>
  <div class="diagram-compare">
    <div class="compare-panel danger"><strong>Modelo anêmico</strong><span>Dados são alterados por agentes externos.</span><small>Regras espalhadas e estado vulnerável</small></div>
    <div class="compare-divider">×</div>
    <div class="compare-panel success"><strong>Modelo rico</strong><span>O objeto valida operações e preserva invariantes.</span><small>Comportamento próximo ao domínio</small></div>
  </div>
</figure>

Modelo rico não é uma obrigação para todos os cadastros. Aplicá-lo a dados triviais pode aumentar a complexidade sem retorno. O princípio KISS continua válido: use o nível de modelagem que o problema justifica.

## Controller ou Handler

**Deve:**

- receber e desserializar a requisição;
- realizar validações de formato;
- delegar o caso de uso;
- retornar status, cabeçalhos e resposta.

**Não deve:** conter cálculo de domínio, acessar banco diretamente ou decidir políticas de negócio.

## DTO

O Data Transfer Object define o contrato de entrada ou saída. Ele protege detalhes internos, reduz dados transportados e pode agregar informações para um consumidor.

**Não deve:** possuir regra de negócio ou mapeamento de persistência.

## Service

O Service representa um caso de uso ou a camada de aplicação. Ele coordena Repositories, objetos de domínio e integrações, além de definir limites transacionais.

Um Service vira uma *God Class* quando absorve todas as regras. Sempre pergunte se determinado comportamento pertence ao próprio objeto de domínio.

## Business Object ou objeto de domínio

É onde vivem regras fundamentais e invariantes:

- cálculos e políticas;
- validação de estados possíveis;
- operações que expressam intenção;
- comportamento independente de frameworks.

## Repository e DAO

Ambos abstraem acesso a dados, mas em níveis diferentes. Um DAO normalmente oferece operações ligadas ao mecanismo de persistência, como registros, tabelas e queries. Um Repository oferece uma visão próxima de uma coleção de objetos de domínio.

| Papel | Vocabulário | Exemplo didático |
|---|---|---|
| DAO | Registros e consultas | `productDao.findRowBySku(sku)` |
| Repository | Objetos e conceitos do negócio | `products.findAvailableBySku(sku)` |

Eles podem coexistir: um Repository pode recorrer a um DAO para recuperar os dados. O nome deve refletir a abstração entregue ao cliente, não apenas a preferência da equipe.

**Não devem:** decidir se um usuário é VIP ou qual política comercial aplicar. O Repository executa uma estratégia de acesso; não define a regra que escolhe a estratégia.

## Entity de domínio e de persistência

Uma entidade de domínio tem identidade e ciclo de vida e pode proteger regras do negócio. Uma entidade JPA/ORM descreve o mapeamento entre objetos e armazenamento. O termo é o mesmo, mas os papéis não são idênticos.

Em projetos simples, uma classe pode cumprir ambos os papéis. Em domínios complexos, separar a entidade de persistência do objeto de domínio pode reduzir acoplamento. A decisão deve considerar o custo de mapear os dados entre representações.

<figure class="concept-figure">
  <figcaption>Mapa de limites: detalhes externos não devem dominar as regras centrais.</figcaption>
  <div class="diagram-stack inverted-stack">
    <div class="diagram-node"><strong>HTTP / Interface</strong><span>Controller e DTO</span></div>
    <div class="diagram-node emphasis"><strong>Aplicação e domínio</strong><span>Service, casos de uso e objetos de negócio</span></div>
    <div class="diagram-node"><strong>Infraestrutura</strong><span>Repository, Entity, ORM e banco</span></div>
  </div>
</figure>

## Checklist para revisão de código

### Exemplo didático: uma Controller com responsabilidades demais

O trecho abaixo é um exemplo parcial de um problema, não uma implementação recomendada:

```java
public void create(CreateProductRequest request) {
    var price = request.price();
    if (request.promotional()) {
        price = price.multiply(new BigDecimal("0.90"));
    }
    entityManager.persist(new ProductEntity(request.name(), price));
}
```

O método mistura entrada HTTP, política de desconto e persistência. Se o desconto mudar, a Controller muda; se a tecnologia de banco mudar, ela também muda. O sufixo não revela essa mistura.

A Controller deveria delegar um caso de uso. O serviço de aplicação coordena a operação, o domínio calcula e valida o preço e o Repository abstrai a persistência. O DTO define os dados transportados; ele não é uma etapa que executa o fluxo.

Num modelo rico, uma operação como `product.applyDiscount(percentage)` deve preservar as regras de validade do preço. Um setter público que aceita qualquer valor pode permitir que outra parte da aplicação contorne essas regras.

### Anti-padrões para reconhecer

| Anti-padrão | Sinal no código | Pergunta de diagnóstico |
|---|---|---|
| Fat Controller | HTTP, cálculos e banco na mesma classe | Posso testar a regra sem simular uma requisição? |
| God Service | Uma classe concentra muitos casos e regras | Que comportamento pertence ao domínio? |
| Entity leakage | A API retorna diretamente entidades ORM | Um detalhe de persistência virou contrato externo? |
| Sinkhole layer | Camadas apenas repassam chamadas | Que limite essa camada realmente protege? |

### Aplicação no Catalog Service

Antes de mover classes, execute a aplicação e rastreie a criação de um produto: contrato de entrada, Controller, serviço de aplicação, domínio e persistência. Registre evidências de onde estão as decisões. Depois, proponha mudanças explicando qual dependência deixam de vazar e qual teste fica mais simples.

Para revisar o fluxo, use estas perguntas:

- A Controller conhece detalhes de banco?
- O DTO contém comportamento de negócio?
- O Service concentra regras que pertencem a um objeto?
- A Entity pode ser colocada em estado inválido por setters públicos?
- O Repository toma decisões comerciais?
- O nome da classe comunica claramente sua responsabilidade?

## Verifique seu entendimento

1. Por que um modelo rico pode facilitar testes unitários?
2. Quando um modelo anêmico simples pode ser suficiente?
3. Qual é a diferença entre orquestrar uma regra e executar a regra?
4. Por que retornar uma Entity diretamente na API aumenta acoplamento?

5. Se um Service monta `ResponseEntity`, qual responsabilidade de protocolo está vazando?
6. O nome Repository ainda faz sentido se a classe só expõe operações sobre registros?

**Roteiro de resposta:** uma mudança na regra de desconto deveria atingir o domínio; uma mudança no formato HTTP, os contratos e adaptadores de entrada. O serviço de aplicação coordena a execução. Nem toda classe precisa de uma interface ou camada adicional: o benefício precisa superar o custo de compreensão e manutenção, conforme o princípio KISS.

## Próximo passo

Continue na [Aula 04 — Do N-Layer à arquitetura Clean](/materiais/aula-04-n-layer-clean), protegendo o núcleo com contratos e adaptadores.
