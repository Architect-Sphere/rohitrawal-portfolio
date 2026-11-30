export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  shortDate: string;
  body: string;
}

export const capabilities = [
  {
    number: '01',
    title: 'Backend engineering',
    text: 'C#, .NET, ASP.NET Core, Web APIs, distributed services and pragmatic application design.'
  },
  {
    number: '02',
    title: 'Cloud & platform engineering',
    text: 'AWS, Azure, containers, Kubernetes, infrastructure as code and delivery automation.'
  },
  {
    number: '03',
    title: 'Frontend & experience',
    text: 'Angular, TypeScript and maintainable interfaces for complex enterprise workflows.'
  },
  {
    number: '04',
    title: 'Architecture & reliability',
    text: 'Event-driven systems, messaging, observability, performance and production resilience.'
  }
];

export const projects = [
  {
    number: '01',
    tag: 'REFERENCE IMPLEMENTATION',
    title: 'Healthcare Claims Platform',
    description: 'A reference architecture for secure claims workflows, auditability and asynchronous processing.',
    stack: ['.NET 10', 'Angular', 'SQL Server', 'Kafka', 'Redis'],
    repositories: [
      { label: 'Frontend Repository', url: 'https://github.com/Architect-Sphere/healthcare-claims-ui' },
      { label: 'API Repository', url: 'https://github.com/Architect-Sphere/healthcare-claims-api' }
    ]
  },
  {
    number: '02',
    tag: 'CLOUD & INFRASTRUCTURE',
    title: 'AWS Cloud-Native Platform',
    description: 'Infrastructure-as-code foundations for containerized workloads, deployment and operational visibility.',
    stack: ['AWS ECS Fargate', 'Terraform', 'Docker', 'CloudWatch']
  },
  {
    number: '03',
    tag: 'DISTRIBUTED SYSTEMS',
    title: 'Reliable Order Processing',
    description: 'An implementation playground for the transactional outbox, idempotent consumers and event-driven workflows.',
    stack: ['ASP.NET Core', 'SQL Server', 'Kafka', 'Redis']
  }
];

export const roles = [
  {
    company: 'CVS Health',
    role: 'Individual Contractor — Senior .NET Developer',
    date: 'Sep 2024 – May 2026',
    detail: 'Worked on healthcare application modernization, claims workflows, Angular micro-frontends, .NET APIs and delivery automation.'
  },
  {
    company: 'LTIMindtree',
    role: 'Senior Specialist — Software Engineering',
    date: 'Oct 2022 – Aug 2024',
    detail: 'Technical leadership across an eight-engineer team, architecture, code reviews, SQL performance and release planning.'
  },
  {
    company: 'Fractal Analytics',
    role: 'Senior Software Engineer',
    date: 'Apr 2020 – Sep 2022',
    detail: 'Enterprise application engineering, modernization and delivery of data-intensive solutions.'
  },
  {
    company: 'Accion Labs',
    role: 'Principal Software Engineer',
    date: 'Nov 2017 – Feb 2020',
    detail: 'Solution design, performance improvement and mentoring across engineering teams.'
  },
  {
    company: 'Microcom',
    role: 'Technical Lead',
    date: 'Mar 2015 – Aug 2017',
    detail: 'Technical leadership and integration services for enterprise and retail systems.'
  }
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'ecs-fargate-vs-eks',
    title: 'AWS ECS Fargate vs EKS: Choosing the Right Container Platform',
    description: 'A decision framework for choosing between simpler managed container operations and Kubernetes flexibility.',
    category: 'AWS & Cloud',
    date: 'November 28, 2026',
    shortDate: 'Nov 2026',
    body: `
      <p>Choosing a container platform is an operational decision as much as a technical one. Amazon ECS with AWS Fargate and Amazon EKS can both run containerized workloads, but they expose different levels of control.</p>
      <h2>Start with the operating model</h2>
      <p><strong>ECS with Fargate</strong> is a strong fit when a team wants to run containers without managing worker nodes. AWS manages the underlying compute capacity, while the team focuses on task definitions, services, networking, IAM and application operations.</p>
      <p><strong>EKS</strong> is a strong fit when Kubernetes compatibility, its ecosystem, portability or Kubernetes-specific operating patterns are important. It provides more flexibility, but teams must understand cluster operations, add-ons, node capacity, upgrades and workload policies.</p>
      <h2>A practical comparison</h2>
      <table><thead><tr><th>Consideration</th><th>ECS Fargate</th><th>EKS</th></tr></thead><tbody><tr><td>Orchestration</td><td>AWS-native ECS</td><td>Kubernetes</td></tr><tr><td>Infrastructure operations</td><td>Lower for serverless tasks</td><td>More operational choices</td></tr><tr><td>Kubernetes ecosystem</td><td>Not native</td><td>Native</td></tr><tr><td>Portability</td><td>More AWS-oriented</td><td>Kubernetes skills and manifests are portable</td></tr><tr><td>Best fit</td><td>Straightforward container platforms</td><td>Kubernetes-standardized platforms</td></tr></tbody></table>
      <h2>Example: a healthcare API platform</h2>
      <p>For a healthcare claims API with a small platform team, ECS Fargate can be a sensible starting point: deploy API containers behind an Application Load Balancer, keep secrets in AWS Secrets Manager, use task roles for workload identity and send logs and metrics to CloudWatch.</p>
      <p>If the organization already operates Kubernetes, needs custom controllers, service mesh capabilities or a shared multi-team Kubernetes platform, EKS may be the better fit.</p>
      <h2>Decision checklist</h2>
      <ol><li>Does the organization already have Kubernetes expertise and operating standards?</li><li>Do workloads need Kubernetes APIs or ecosystem components?</li><li>How much cluster-level control is genuinely required?</li><li>Who owns upgrades, observability, security policies and incident response?</li><li>What are the total costs, including engineering and operational effort?</li></ol>
      <p><strong>Takeaway:</strong> Choose the simplest platform that meets your requirements. EKS is not automatically more mature, and Fargate is not automatically cheaper. The right choice depends on workload needs and the team's ability to operate the platform.</p>
    `
  },
  {
    slug: 'kafka-consumer-reliability',
    title: 'Kafka Consumer Reliability: Retries, Idempotency and Dead-Letter Handling',
    description: 'The practical controls that help consumers recover from transient errors without creating duplicate business effects.',
    category: 'Distributed Systems',
    date: 'November 28, 2026',
    shortDate: 'Nov 2026',
    body: `
      <p>A Kafka consumer is part of a distributed system. It must expect temporary dependency failures, malformed messages, duplicate delivery and deployments that interrupt processing.</p>
      <h2>Separate transient and permanent failures</h2>
      <p>A timeout calling a downstream service may be transient. A message that fails schema validation may be permanently invalid. Treating both the same creates noisy retry loops.</p>
      <pre><code>Consume event
    |
Validate schema and contract
    |
Process business operation
    |
 +-- success --> commit offset
 |
 +-- transient failure --> bounded retry with backoff
 |
 +-- permanent failure --> dead-letter topic + alert</code></pre>
      <h2>Make processing idempotent</h2>
      <p>Kafka delivery and consumer processing can be repeated around failures and rebalances. Include a stable event ID. Before applying a business effect, check whether that event has already been processed.</p>
      <p>For database-backed consumers, the business update and processed-event marker should be committed in one database transaction.</p>
      <h2>Keep retries bounded</h2>
      <p>Unbounded immediate retries can block partitions and amplify an outage. Use bounded attempts, exponential backoff with jitter, and a clear policy for exhausted messages. Depending on ordering requirements, retry topics or a dedicated retry processor may be appropriate.</p>
      <h2>Observe the system</h2>
      <ul><li>Consumer lag and time spent behind.</li><li>Processing latency and error rate.</li><li>Retry volume and retry age.</li><li>Dead-letter topic count and oldest message age.</li><li>Rebalance frequency and commit failures.</li></ul>
      <h2>Define the recovery contract</h2>
      <p>A dead-letter topic is not a trash bin. Define who investigates it, how the original event is preserved, how corrected messages are replayed and how duplicate effects are prevented.</p>
      <p><strong>Takeaway:</strong> Reliability is a complete operating model: clear failure classification, bounded retries, idempotent processing, observability and a tested recovery procedure.</p>
    `
  },
  {
    slug: 'transactional-outbox',
    title: 'The Dual-Write Problem: Why Your Database and Kafka Can Drift',
    description: 'A practical explanation of the dual-write failure mode and how the transactional outbox pattern makes event publication reliable.',
    category: 'System Design',
    date: 'November 28, 2026',
    shortDate: 'Nov 2026',
    body: `
      <p>A service often needs to update its database and publish an event. For example, an order API writes an order to SQL Server and publishes <code>OrderCreated</code> to Kafka.</p>
      <p>The problem is that these are two independent operations. A successful database commit followed by a failed Kafka publish leaves the system inconsistent. Reversing the order creates the opposite failure: an event can be published for a database transaction that later rolls back.</p>
      <h2>The unreliable dual write</h2>
      <pre><code>API request
   |
   +--&gt; Commit order to SQL Server
   |
   +--&gt; Publish OrderCreated to Kafka</code></pre>
      <p>There is no single atomic transaction covering both SQL Server and Kafka in a typical application. Retries alone do not remove the failure window.</p>
      <h2>Use a transactional outbox</h2>
      <p>Write the business record and an outbox record in the same database transaction:</p>
      <pre><code>BEGIN TRANSACTION
  INSERT INTO Orders (...)
  INSERT INTO OutboxMessages (...)
COMMIT</code></pre>
      <p>A separate publisher reads pending outbox messages and publishes them to Kafka. After successful publication, it marks the message as processed.</p>
      <pre><code>.NET API
   |
   v
SQL transaction
   +--&gt; Orders
   +--&gt; OutboxMessages
             |
             v
       Outbox publisher
             |
             v
           Kafka</code></pre>
      <p>The important guarantee is that the order and its event record are committed together. The publisher can retry delivery after transient failures without losing the intent to publish.</p>
      <h2>Design for at-least-once delivery</h2>
      <p>A publisher can crash after Kafka accepts a message but before the outbox row is marked as processed. The message may therefore be published again.</p>
      <p>Consumers should be idempotent. Give every event a stable identifier and record processed identifiers (or use a business idempotency key) so duplicate delivery does not duplicate the business effect.</p>
      <h2>Production considerations</h2>
      <ul><li>Claim rows safely when multiple publisher instances run.</li><li>Use bounded batches and backoff for transient failures.</li><li>Move poison messages to an observable failure state.</li><li>Track oldest pending message age and publish latency.</li><li>Retain event identifiers, timestamps and correlation IDs.</li><li>Define cleanup and retention policies for processed rows.</li></ul>
      <p>The outbox pattern does not create magical exactly-once delivery across independent systems. It provides a durable bridge from a committed database transaction to eventual event publication, while consumers handle duplicates safely.</p>
      <p><strong>Takeaway:</strong> Reliable event-driven systems are built by designing for retries, duplicates and partial failure — not by assuming those failures will never happen.</p>
    `
  }
];
