---
slug: "aula-06-arquitetura-orientada-eventos"
title: "Aula 06 — Arquitetura orientada a eventos"
description: "Apresenta eventos, produtores, barramentos e consumidores, relacionando desacoplamento e idempotência aos trade-offs de consistência eventual, CAP, ACID e BASE."
course: "Engenharia de Software"
discipline: "Arquitetura de Software"
module: "Arquitetura Orientada a Eventos"
category: "Aula 06"
type: "material"
resourceType: "slides"
externalUrl: "https://canva.link/y8kq9eewk98a6ou"
provider: "Canva · Lucas Martins"
tags: ["eda", "eventos", "mensageria", "idempotência", "cap", "acid", "base"]
icon: "fas fa-display"
readingMinutes: 28
updatedAt: "2026-12-09"
order: 115
---

# Aula 06 — Arquitetura orientada a eventos

Em uma arquitetura orientada a eventos, serviços reagem a fatos. Em vez de um componente ordenar que outro execute uma ação imediatamente, ele publica que algo aconteceu: `PedidoCriado`, `PagamentoAprovado` ou `EntregaIniciada`.

## Evento como fato imutável

Ao final desta aula, você deve conseguir distinguir comando e evento, desenhar produtor e consumidores, explicar entregas duplicadas e discutir consistência com base no impacto para o usuário.

Um evento registra uma mudança ocorrida no passado. Por isso, seu nome costuma usar o particípio e seu conteúdo deve carregar os dados necessários para compreender o fato.

`ConfirmarPagamento` expressa uma intenção: é um comando que ainda pode ser recusado. `PagamentoConfirmado` registra um resultado que já ocorreu. O fato permanece histórico mesmo que um estorno seja realizado depois; o estorno é outro fato.

<figure class="concept-figure">
  <figcaption>Fluxo fundamental da comunicação orientada a eventos.</figcaption>
  <div class="diagram-flow">
    <div class="diagram-node"><strong>Produtor</strong><span>Detecta a mudança</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node emphasis"><strong>Barramento</strong><span>Encaminha conforme garantias de entrega</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node"><strong>Consumidor</strong><span>Reage no próprio ritmo</span></div>
  </div>
</figure>

## Componentes

### Produtor

Publica um evento válido e não precisa conhecer seus consumidores. Essa ignorância reduz acoplamento: novos consumidores podem surgir sem alterar o produtor.

### Barramento ou broker

Intermedeia a comunicação. Garantias de retenção, entrega, ordenação e reprocessamento dependem da tecnologia e configuração. Kafka, RabbitMQ, AWS SQS, SNS e EventBridge atendem necessidades diferentes de fila, streaming ou distribuição de mensagens; não são substitutos equivalentes.

### Consumidor

Escuta eventos e executa uma reação. Precisa ser **idempotente**: processar o mesmo evento mais de uma vez não deve duplicar efeitos indevidos.

## Fan-out

Um único fato pode iniciar vários fluxos independentes.

<figure class="concept-figure">
  <figcaption>Fan-out do evento VendaRealizada para consumidores com responsabilidades diferentes.</figcaption>
  <div class="hub-diagram">
    <div class="hub-center"><strong>Venda realizada</strong><span>Evento</span></div>
    <div class="hub-spokes">
      <div class="diagram-node"><strong>Estoque</strong><span>Reserva itens</span></div>
      <div class="diagram-node"><strong>Fiscal</strong><span>Emite nota</span></div>
      <div class="diagram-node"><strong>Logística</strong><span>Prepara entrega</span></div>
      <div class="diagram-node"><strong>Analytics</strong><span>Atualiza indicadores</span></div>
    </div>
  </div>
</figure>

## Benefícios e desafios

### Exemplo didático: uma compra confirmada

O pagamento publica `PagamentoConfirmado`. Reservas confirma os assentos, notificações envia o comprovante e relatórios atualiza as vendas. Cada consumidor reage ao mesmo fato com uma responsabilidade diferente.

Para distribuir uma cópia a cada grupo de interessados, é necessário um mecanismo de fan-out. Colocar todos os consumidores disputando mensagens em uma única fila não garante que todos recebam cada evento. No trabalho prático, o tópico SNS pode distribuir para filas SQS separadas por finalidade; consumidores da mesma fila dividem o processamento daquele grupo.

Se notificações ficar indisponível, a recuperação depende de retenção e políticas de entrega configuradas. Adotar eventos, por si só, não garante que mensagens nunca se percam.

| Benefício | Consequência prática |
|---|---|
| Desacoplamento | Produtor não depende da disponibilidade imediata do consumidor |
| Resiliência | Eventos persistidos podem ser processados após recuperação |
| Escalabilidade | Consumidores podem aumentar sua capacidade separadamente |
| Extensibilidade | Novas reações são adicionadas sem mudar o produtor |

Os desafios também são relevantes: fluxo não linear, debugging distribuído, duplicidade, ordenação, observabilidade e consistência eventual.

## Idempotência

Se um consumidor debita um pagamento duas vezes porque recebeu a mesma mensagem novamente, o sistema falhou. Estratégias comuns incluem:

- armazenar o identificador do evento processado;
- usar uma chave idempotente na operação de destino;
- projetar operações que produzam o mesmo resultado quando repetidas;

Retry e Dead Letter Queue auxiliam a recuperação e a investigação de falhas, mas não tornam uma operação idempotente por si só.

### Exemplo didático: falha depois do processamento

O consumidor envia um comprovante e cai antes de confirmar a mensagem. Ela pode ser entregue novamente. Consultar um identificador já processado ajuda, mas existe um detalhe: se o efeito ocorrer e o registro desse identificador falhar, a próxima tentativa ainda poderá repetir o efeito.

Quando registro e efeito estão no mesmo banco, pode-se coordená-los em uma transação e usar uma restrição de unicidade. Para efeitos externos, como uma chamada a outro serviço, é necessário considerar o contrato de idempotência do destino e a reconciliação de resultados desconhecidos. A [AWS Builders' Library explica o uso de identificadores de requisição em APIs idempotentes](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/).

<figure class="concept-figure compact-figure">
  <figcaption>Consumidor idempotente reconhece a repetição antes de aplicar o efeito.</figcaption>
  <div class="diagram-flow">
    <div class="diagram-node"><strong>Evento #42</strong><span>Recebido</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node emphasis"><strong>Já processei?</strong><span>Consulta chave idempotente</span></div>
    <span class="diagram-arrow">→</span>
    <div class="diagram-node"><strong>Ignorar ou executar</strong><span>Um único efeito</span></div>
  </div>
</figure>

## Consistência imediata e eventual

Uma garantia forte de leitura pode exigir que uma consulta posterior a uma escrita concluída observe esse resultado. Manter essa garantia entre nós exige coordenação; o custo depende do sistema e das operações envolvidas.

Na consistência eventual, partes do sistema podem exibir estados temporariamente distintos. Sem novas atualizações e com a comunicação e o processamento restabelecidos, as cópias devem convergir. “Eventual” não promete um prazo fixo: é necessário monitorar atrasos e falhas.

No exemplo da compra, a interface pode mostrar “Pagamento recebido; confirmação da reserva em processamento”. Assim, ela descreve o estado real enquanto aguarda a atualização, em vez de declarar a conclusão de uma etapa que ainda não ocorreu.

<figure class="concept-figure">
  <figcaption>O estado se propaga ao longo do tempo em uma arquitetura eventualmente consistente.</figcaption>
  <div class="timeline-diagram">
    <div><strong>T0</strong><span>Pagamento aprovado</span></div>
    <div><strong>T1</strong><span>Evento publicado</span></div>
    <div><strong>T2</strong><span>Pedido atualizado</span></div>
    <div><strong>T3</strong><span>Interfaces convergem</span></div>
  </div>
</figure>

## Teorema CAP

O teorema CAP trata de garantias em sistemas distribuídos diante de uma partição de rede:

- **Consistência (C):** as operações se comportam como se existisse uma única cópia atualizada, respeitando a ordem temporal das operações concluídas;
- **Disponibilidade (A):** requisições a nós que não falharam obtêm uma resposta válida; devolver um erro de indisponibilidade não satisfaz essa garantia;
- **Partição (P):** mensagens entre grupos de nós se perdem ou atrasam, impedindo a comunicação necessária.

Durante uma partição, não é possível garantir simultaneamente C e A. O sistema pode recusar certas operações para preservar consistência ou continuar atendendo sem essa garantia. Isso não é uma escolha livre de “duas letras” válida em qualquer situação. A [explicação de CAP da IBM](https://www.ibm.com/think/topics/cap-theorem) apresenta o conflito entre consistência e disponibilidade durante falhas de comunicação.

**Exemplo didático:** dois pontos de venda perderam comunicação e não conseguem verificar se o último assento foi reservado. Bloquear novas reservas protege a exclusividade e reduz disponibilidade. Aceitar reservas nos dois lados mantém atendimento, mas pode gerar conflito que o negócio terá de resolver.

## ACID e BASE

### ACID

ACID descreve propriedades de transações:

- **Atomicidade:** as alterações da transação são confirmadas juntas ou desfeitas.
- **Consistência:** regras de integridade devem ser preservadas; esse C não é a mesma definição de consistência usada em CAP.
- **Isolamento:** controla a interferência entre transações concorrentes, conforme o nível adotado.
- **Durabilidade:** alterações confirmadas persistem segundo as garantias do armazenamento.

Uma transferência ilustra a atomicidade: débito e crédito devem fazer parte da mesma transação quando estão sob o mesmo gerenciador transacional. Isso não significa execução instantânea ou uma transação global entre todos os serviços. Veja a [introdução a transações do PostgreSQL](https://www.postgresql.org/docs/current/tutorial-transactions.html).

### BASE

BASE reúne as ideias de **Basically Available** (disponibilidade como prioridade), **Soft State** (estado que pode mudar durante a sincronização) e **Eventual Consistency** (convergência eventual). É uma forma de discutir concessões de projeto, não uma exigência de abandonar transações ao usar microsserviços.

Um serviço pode usar transações ACID localmente e propagar resultados por eventos para outros serviços. SQL não implica automaticamente consistência global, e NoSQL não significa ausência de transações. As garantias precisam ser examinadas por operação e tecnologia.

![Exemplo de uma fila SQS que pode atuar como canal de eventos](/images/aws-eventos/sqs/resumo_sqs.png)

## Verifique seu entendimento

1. Por que o produtor não deve conhecer seus consumidores?
2. Qual efeito uma mensagem duplicada causaria no seu domínio?
3. O usuário consegue compreender que uma atualização ainda está sendo processada?
4. Em uma partição, seu caso prioriza consistência ou disponibilidade?
5. Qual evento representa um fato e não uma ordem?

**Roteiro de resposta:** escolha um fato concluído, liste seus consumidores e explique onde cada mensagem fica retida durante uma falha. Depois, simule uma repetição e descreva como o efeito é protegido. Diferencie uma transação local da propagação do resultado entre serviços.

## Continue praticando

Comece pelo [trabalho prático de eventos](/tutoriais/criando-iam), avance até o [consumer SQS](/tutoriais/consumer-sqs) e explore o [tutorial de DLQ](/tutoriais/dlq). Observe o que acontece com a mensagem quando o consumidor falha antes e depois de executar seu trabalho.
