# AI lexicon for pharmacoepidemiology

John Diaz-Decaro, Emaan Rashidi, Saamir Pasha, Shengfeng Wang and Duncan Mahood

We began with 78 entries and compared definitions with scientific publications, regulatory guidance and technical documentation. Two reviewers separately assessed 59 draft entries. We used their feedback to revise definitions and separate related concepts. The expanded draft includes 105 entries across 5 categories.

Generative AI assisted with drafting and editing. The examples illustrate research tasks and do not report study findings. Links point to supporting or related material. Provisional references still need verification.

Suggested citation: Diaz-Decaro J, Rashidi E, Pasha S, Wang S, Mahood D. AI lexicon for pharmacoepidemiology. Working draft, 29 December 2026. [Project site](https://ispe-dtai-sig.github.io/agentic-ai-glossary/)

## Artificial intelligence (AI)

ID 1 · Foundational AI and machine learning

An AI system infers from inputs how to generate predictions, content, recommendations or decisions in pursuit of explicit or implicit objectives. Systems vary in autonomy and adaptability.

**Application in pharmacoepidemiology**  
In a pregnancy cohort, researchers use AI to flag prescriptions that overlap the first trimester.

Reference: [OECD, AI system definition (2024)](https://doi.org/10.1787/623da898-en)

## Machine learning (ML)

ID 2 · Foundational AI and machine learning

Methods that enable computational models to learn from data to improve performance on a task.

**Application in pharmacoepidemiology**  
To compare two diabetes drugs, analysts estimate propensity scores from baseline characteristics using gradient boosting.

Reference: [FDA, Digital Health and AI Glossary](https://www.fda.gov/science-research/fda-and-super-intelligence/fda-digital-health-and-artificial-intelligence-glossary-educational-resource)

## Natural language processing (NLP)

ID 3 · Foundational AI and machine learning

Methods that let computers analyze, interpret or generate human language, including written text and speech.

**Application in pharmacoepidemiology**  
For a statin study, extracting smoking status from free-text notes fills gaps in structured electronic health record (EHR) fields.

Reference: [FDA, Digital Health and AI Glossary](https://www.fda.gov/science-research/fda-and-super-intelligence/fda-digital-health-and-artificial-intelligence-glossary-educational-resource)

## Generative AI

ID 4 · Foundational AI and machine learning

AI that generates content such as text, images, code or synthetic data from patterns learned during training.

**Application in pharmacoepidemiology**  
An investigator uses generative AI to draft the eligibility criteria for a vaccine effectiveness protocol.

Reference: [NIST, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Large language model (LLM)

ID 5 · Foundational AI and machine learning

A generative model trained on large text corpora that predicts and produces language.

**Application in pharmacoepidemiology**  
For a target trial emulation, a reviewer asks an LLM to locate the passage defining time zero.

Reference: [FDA, Digital Health and AI Glossary](https://www.fda.gov/science-research/fda-and-super-intelligence/fda-digital-health-and-artificial-intelligence-glossary-educational-resource)

## Multimodal

ID 6 · Foundational AI and machine learning

Able to process or generate more than one type of information, such as text, images, audio, or structured data.

**Application in pharmacoepidemiology**  
Combining radiographs with clinical notes helps identify fractures among new users of sedatives.

Reference: [FDA, Digital Health and AI Glossary](https://www.fda.gov/science-research/fda-and-super-intelligence/fda-digital-health-and-artificial-intelligence-glossary-educational-resource)

## Prompt

ID 7 · Foundational AI and machine learning

Input that guides a generative AI model’s response, such as instructions, questions, examples or task context.

**Application in pharmacoepidemiology**  
“Which variables in this cohort were measured before treatment initiation?”

Reference: [IBM, Prompt engineering techniques](https://www.ibm.com/think/topics/prompt-engineering-techniques)

## Human-in-the-loop

ID 8 · Foundational AI and machine learning

An approach in which a person actively reviews work, supplies feedback or makes decisions at specified stages of an AI process.

**Application in pharmacoepidemiology**  
An epidemiologist reviews an AI-drafted directed acyclic graph (DAG) before selecting variables for adjustment.

Background: [Human-in-the-loop machine learning, Artificial Intelligence Review](https://doi.org/10.1007/s10462-022-10246-w)

## Small language model (SLM)

ID 9 · Foundational AI and machine learning

A language model with relatively few parameters that often requires less memory or computing power than larger models. The size threshold varies by context.

**Application in pharmacoepidemiology**  
To keep patient notes on site, investigators run a compact language model locally to extract reasons for stopping treatment.

Provisional reference: [Small Language Models: Survey, Measurements, and Insights](https://arxiv.org/abs/2409.15790)

## Vision language model (VLM)

ID 10 · Foundational AI and machine learning

A model that jointly processes images and text to support tasks such as captioning, extraction, or image-grounded reasoning.

**Application in pharmacoepidemiology**  
A reviewer asks a model to read a study timeline alongside its caption to check whether follow-up began before treatment assignment.

Provisional reference: [An Introduction to Vision-Language Modeling](https://arxiv.org/abs/2405.17247)

## Prompt engineering

ID 11 · Foundational AI and machine learning

The practice of designing structured instructions—including task, context, constraints, and examples—to reliably shape a model's output.

**Application in pharmacoepidemiology**  
Adding examples of family history to a prompt helps distinguish a patient’s own stroke history from a relative’s.

Reference: [Pre-train, Prompt, and Predict: A Systematic Survey of Prompting Methods in Natural Language Processing](https://doi.org/10.1145/3560815)

## System prompt

ID 12 · Foundational AI and machine learning

Instructions supplied at the system level that guide a model’s role, scope and responses across a task or conversation.

**Application in pharmacoepidemiology**  
Across all protocol reviews, the assistant follows a standing instruction to flag assumptions about missing data.

Reference: [Microsoft Learn, system messages](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/advanced-prompt-engineering) · Also see: [Anthropic, prompting](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)

## User prompt

ID 13 · Foundational AI and machine learning

A request or material supplied by the user for the model to process.

**Application in pharmacoepidemiology**  
“Which potential confounders did the authors measure before the first prescription?”

Reference: [OpenAI, Model Spec](https://model-spec.openai.com/2025-12-18.html)

## Token

ID 14 · Foundational AI and machine learning

A unit a model processes, such as a word, part of a word or punctuation mark in a text model.

**Application in pharmacoepidemiology**  
Counting tokens helps an analyst decide how many EHR notes to include in each extraction request.

Reference: [Microsoft Learn, Prompt tokens](https://learn.microsoft.com/en-us/ai-builder/licensing-prompt-tokens)

## Data leakage

ID 15 · Foundational AI and machine learning

When information from the intended test or evaluation dataset improperly influences model development.

**Application in pharmacoepidemiology**  
Visits from the same patient appear in both the training and test sets for a treatment discontinuation model.

Reference: [Leakage and the reproducibility crisis in machine-learning-based science](https://doi.org/10.1016/j.patter.2023.100804)

## Overfitting

ID 16 · Foundational AI and machine learning

When a model learns patterns specific to its training data that do not generalize to new data.

**Application in pharmacoepidemiology**  
A model memorizes training notes about statin intolerance but misses similar cases in new notes.

Reference: [FDA, Digital Health and AI Glossary](https://www.fda.gov/science-research/fda-and-super-intelligence/fda-digital-health-and-artificial-intelligence-glossary-educational-resource)

## Class imbalance

ID 17 · Foundational AI and machine learning

A distribution in which some classes are substantially less common than others in training or evaluation data. This can affect learning and obscure poor performance on rare classes.

**Application in pharmacoepidemiology**  
Only 10 of 1,000 training records contain a confirmed case of drug-induced liver injury.

Reference: [Mosquera et al., class imbalance](https://pubmed.ncbi.nlm.nih.gov/38861161/) · Also see: [Google ML glossary](https://developers.google.com/machine-learning/glossary/fundamentals)

## AI agent

ID 18 · Agents and agentic systems

A model, often an LLM, combined with tools and instructions to complete a bounded task.

**Application in pharmacoepidemiology**  
To find comparable cohorts, a researcher delegates the search for active-comparator studies to an AI agent.

Reference: [Building Effective AI Agents](https://www.anthropic.com/engineering/building-effective-agents)

## Agentic AI system

ID 19 · Agents and agentic systems

An AI system in which one or more agents choose and carry out steps toward a goal, adapting to intermediate results and using tools when needed.

**Application in pharmacoepidemiology**  
When claims lack vaccination dates, the system checks a linked immunization registry for administration records.

Reference: [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

## Orchestration

ID 20 · Agents and agentic systems

The coordination of tasks, tools and agents, including when each runs and how results pass between steps.

**Application in pharmacoepidemiology**  
In a multisite cohort study, a central service routes each site’s eligibility counts to an automated quality check.

Reference: [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

## Autonomy (spectrum of autonomy)

ID 21 · Agents and agentic systems

The degree to which a system acts without human direction, from tightly supervised to largely independent.

**Application in pharmacoepidemiology**  
An agent can flag duplicate adverse event reports independently but needs approval to merge them.

Reference: [Explanatory memorandum on the updated OECD definition of an AI system](https://oecd.ai/en/ai-publications/explanatory-memorandum-on-the-updated-oecd-definition-of-an-ai-system)

## Multi-agent system

ID 22 · Agents and agentic systems

A system in which two or more AI agents interact to perform tasks.

**Application in pharmacoepidemiology**  
One agent drafts a DAG for a statin study while another checks the proposed arrows against the study timeline.

Reference: [Google Cloud, Multi-agent AI system](https://docs.cloud.google.com/architecture/multiagent-ai-system)

## Workflow

ID 23 · Agents and agentic systems

The end-to-end sequence of steps, handoffs, and checkpoints an agentic system follows to complete a task.

**Application in pharmacoepidemiology**  
Building treatment episodes from pharmacy claims involves removing reversals, ordering fills by date and applying a gap rule.

Reference: [Building Effective AI Agents](https://www.anthropic.com/engineering/building-effective-agents)

## Planning / re-planning

ID 24 · Agentic capabilities

Developing a sequence of actions to achieve a goal and revising it in response to new information or intermediate results.

**Application in pharmacoepidemiology**  
When baseline lab values are missing at one site, the agent adds a site-specific missingness assessment to its plan.

Reference: [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

## Reasoning

ID 25 · Agentic capabilities

The process by which an AI system uses available information to draw conclusions or choose actions.

**Application in pharmacoepidemiology**  
A reviewer flags possible immortal time because exposure requires two fills but follow-up starts at the first.

Reference: [Ke et al., Survey of frontiers in LLM reasoning](https://mlanthology.org/tmlr/2025/ke2025tmlr-survey/)

## Tool use / tool call

ID 26 · Agentic capabilities

Invoking an external function, database, calculator, or retrieval system.

**Application in pharmacoepidemiology**  
An agent calls a drug dictionary to identify the active ingredients in a combination tablet.

Reference: [Building Effective AI Agents](https://www.anthropic.com/engineering/building-effective-agents)

## Memory

ID 27 · Agentic capabilities

Information a system retains and reuses across steps or sessions.

**Application in pharmacoepidemiology**  
During a review update, the assistant recalls the team’s earlier decision to exclude studies of prevalent users.

Reference: [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

## Retrieval / retrieval-augmented generation (RAG)

ID 28 · Agentic capabilities

Architecture that retrieves external documents or data and conditions generation on retrieved context to reduce unsupported outputs.

**Application in pharmacoepidemiology**  
To explain how missing baseline HbA1c values will be handled, the assistant retrieves the protocol’s imputation plan.

Reference: [NIST, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Context / state

ID 29 · Agentic capabilities

The information a system carries forward as it works.

**Application in pharmacoepidemiology**  
While applying cohort exclusions, the agent keeps track of which patients remain eligible after each step.

Reference: [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

## Feedback loop / iterative refinement

ID 30 · Agentic capabilities

Repeated cycles in which output is checked and improved.

**Application in pharmacoepidemiology**  
After reviewers identify missed confounders, the team revises the DAG prompt and tests it on another study.

Reference: [Anthropic, Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) · Background: [NIST, AI Risk Management Framework](https://doi.org/10.6028/NIST.AI.100-1)

## Guardrails

ID 31 · Agentic capabilities

Technical, procedural, or methodological constraints intended to keep AI behavior within acceptable bounds.

**Application in pharmacoepidemiology**  
A disclosure rule blocks publication of small cell counts in a study of rare pregnancy outcomes.

Reference: [NIST, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Semantic catalog layer

ID 32 · Agentic capabilities

A searchable representation of available data assets, variables, metadata, and their meaning within a data environment.

**Application in pharmacoepidemiology**  
Before selecting sites, investigators search a data catalog for EHR fields that distinguish orders from administered doses.

Reference: [Data Catalog Vocabulary (DCAT) – Version 3](https://www.w3.org/TR/vocab-dcat-3/)

## Reinforcement learning from human feedback (RLHF)

ID 33 · Agentic capabilities

Training that uses human ratings to steer a model toward preferred behavior.

**Application in pharmacoepidemiology**  
Developers train a model using epidemiologists’ rankings of competing drug safety summaries.

Background: [NIST, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Methods module / skill

ID 34 · Agentic capabilities

Reusable, structured methodological guidance loaded when relevant.

**Application in pharmacoepidemiology**  
For a target trial emulation, an agent loads a checklist for aligning eligibility, treatment assignment and follow-up.

Background: [Building Effective AI Agents](https://www.anthropic.com/engineering/building-effective-agents)

## Model Context Protocol (MCP)

ID 35 · Agentic capabilities

An open standard that lets AI systems connect to external resources—databases, APIs, or search tools—in a consistent way.

**Application in pharmacoepidemiology**  
Through MCP, researchers connect a study assistant to a data dictionary and a tool that counts eligible patients for feasibility checks.

Reference: [Model Context Protocol Specification](https://modelcontextprotocol.io/specification)

## API (application programming interface)

ID 36 · Agentic capabilities

A defined interface that lets software components exchange data or access one another’s functions programmatically.

**Application in pharmacoepidemiology**  
A script sends product codes to a drug terminology API to retrieve ingredient names.

Reference: [NIST, application programming interface](https://csrc.nist.gov/glossary/term/application_programming_interface) · Also see: [OpenAPI, Specification 3.1.1](https://spec.openapis.org/oas/v3.1.1.html)

## Harness engineering

ID 37 · Agentic capabilities

The work of wiring up an agent's execution environment—its available tools, skill files, sub-agent routing, and error handling—separate from training the underlying model.

**Application in pharmacoepidemiology**  
Developers configure an agent to retry failed cohort queries instead of recording zero eligible patients.

Reference: [Harness engineering: leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/)

## Knowledge base

ID 38 · Agentic capabilities

A curated set of sources—guidelines, protocols, regulatory documents, or internal SOPs—that an agent can consult.

**Application in pharmacoepidemiology**  
When defining stroke in claims, analysts consult a curated collection of validated outcome algorithms.

Background: [Anthropic, retrieval and tools](https://www.anthropic.com/engineering/building-effective-agents) · Background: [Data Catalog Vocabulary (DCAT) – Version 3](https://www.w3.org/TR/vocab-dcat-3/)

## Structured output

ID 39 · Agentic capabilities

A model response constrained to a consistent, parsable format, such as JSON, a table, or a template, rather than free text.

**Application in pharmacoepidemiology**  
For each emulated trial, reviewers receive separate fields for eligibility, treatment strategies, time zero and follow-up.

Provisional reference: [JSON Schema: A Media Type for Describing JSON Documents, Draft 2020-12](https://json-schema.org/draft/2020-12/json-schema-core) · Also see: [OpenAI, structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs)

## Model temperature

ID 40 · Agentic capabilities

A sampling parameter that adjusts the probability distribution used to select output tokens. Lower values generally favor more probable tokens but cannot guarantee accuracy or identical responses.

**Application in pharmacoepidemiology**  
Analysts vary the sampling temperature to see how consistently a model extracts smoking status from the same notes.

Reference: [Google Cloud, Generation parameters](https://docs.cloud.google.com/gemini-enterprise-agent-platform/reference/models/inference?hl=en)

## Reproducibility settings and controls

ID 41 · Agentic capabilities

Settings, recorded inputs and execution conditions used to reduce variation and support repeat runs. Identical settings may still yield different outputs.

**Application in pharmacoepidemiology**  
To reproduce an AI-assisted confounder review, investigators save the model version, prompt and candidate variable list.

Reference: [OpenAI, Reproducible outputs with the seed parameter](https://developers.openai.com/cookbook/examples/reproducible_outputs_with_the_seed_parameter)

## Fallback model or procedure

ID 42 · Agentic capabilities

A prespecified alternative model, method or procedure used when the primary approach is unavailable, fails or misses a defined acceptance criterion.

**Application in pharmacoepidemiology**  
The protocol calls for manual chart review if automated bleeding detection falls below the sensitivity threshold.

Reference: [Morris et al. (2022), fallback procedures](https://doi.org/10.1186/s13063-022-06097-z) · Also see: [OpenRouter, Model fallbacks](https://learn.openrouter.ai/courses/control-routing/model-fallbacks)

## Agentic evaluation (“evals”)

ID 43 · Evaluation, validation, and governance

Structured assessment of how well an agent completes a task, during development and after deployment.

**Application in pharmacoepidemiology**  
In a test cohort, reviewers check whether an agent applied every exclusion in the latest protocol amendment.

Reference: [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · Background: [NIST, AI Risk Management Framework](https://doi.org/10.6028/NIST.AI.100-1)

## Validation

ID 44 · Evaluation, validation, and governance

A structured process for demonstrating that an AI model, agent, workflow, or output performs adequately for its intended use.

**Application in pharmacoepidemiology**  
Researchers compare AI-identified bleeding events with independently adjudicated cases.

Reference: [Reflection paper on the use of Artificial Intelligence in the medicinal product lifecycle](https://www.ema.europa.eu/en/scientific-guidelines/use-artificial-intelligence-ai-medicinal-product-lifecycle)

## Deterministic evaluation

ID 45 · Evaluation, validation, and governance

A check with a single, objectively correct answer.

**Application in pharmacoepidemiology**  
A test checks that the cohort excludes patients with only 179 days of the required 180-day enrollment period.

Background: [Holistic Evaluation of Language Models](https://openreview.net/forum?id=iO4LZibEqW)

## Benchmark / benchmarking

ID 46 · Evaluation, validation, and governance

A comparison of system performance against a defined reference task, dataset, method, model, or human standard.

**Application in pharmacoepidemiology**  
Three models identify vaccination dates from the same EHR notes, using expert annotations as the benchmark.

Reference: [Holistic Evaluation of Language Models](https://openreview.net/forum?id=iO4LZibEqW)

## LLM-as-a-judge

ID 47 · Evaluation, validation, and governance

Using an LLM to score another agent’s output against a rubric or reference.

**Application in pharmacoepidemiology**  
Reviewers use an LLM to score whether draft protocols explain how they will handle missing covariates.

Reference: [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) · Background: [Holistic Evaluation of Language Models](https://openreview.net/forum?id=iO4LZibEqW)

## Golden / reference dataset

ID 48 · Evaluation, validation, and governance

A curated set of correct examples representing gold-standard performance.

**Application in pharmacoepidemiology**  
Clinicians adjudicate suspected liver injury cases to create a reference set for testing a classifier.

Reference: [FDA, Digital Health and AI Glossary](https://www.fda.gov/science-research/fda-and-super-intelligence/fda-digital-health-and-artificial-intelligence-glossary-educational-resource)

## Model confidence score

ID 49 · Evaluation, validation, and governance

A numerical value produced by a model or workflow to indicate how strongly it supports a prediction, classification, or decision.

**Application in pharmacoepidemiology**  
When the model assigns low confidence to a vaccine dose date, a reviewer checks the original record.

Background: [TRIPOD+AI statement: updated guidance for reporting clinical prediction models that use regression or machine learning methods](https://doi.org/10.1136/bmj-2023-078378)

## Reviewer calibration

ID 50 · Evaluation, validation, and governance

Reviewers apply shared criteria to common examples, compare judgments and resolve differences to improve consistency.

**Application in pharmacoepidemiology**  
Reviewers compare ratings on five target trial emulations to agree on what counts as clearly reported time zero.

Reference: [Cochrane rapid review guidance](https://doi.org/10.1136/bmj-2023-076335) · Also see: [ETS, scoring practices](https://www.ets.org/content/dam/ets-india/pdfs/about/cr_best_practices.pdf)

## Performance threshold

ID 51 · Evaluation, validation, and governance

A predefined level of performance that an agent or system must meet for a specified task or use.

**Application in pharmacoepidemiology**  
A study requires at least 95% sensitivity before a model can screen out suspected liver injury cases.

Reference: [NIST, AI Risk Management Framework](https://doi.org/10.6028/NIST.AI.100-1)

## Performance drift

ID 52a · Evaluation, validation, and governance

A change over time in how well a deployed model or system performs on a defined task.

**Application in pharmacoepidemiology**  
An unchanged bleeding classifier detects a smaller share of confirmed cases each quarter.

Reference: [Monitoring strategies for deployed clinical prediction models](https://pubmed.ncbi.nlm.nih.gov/40482691/)

## Performance regression

ID 52b · Evaluation, validation, and governance

A decline in performance on a previously tested task compared with a baseline, such as an earlier system version.

**Application in pharmacoepidemiology**  
On the same 100 confirmed bleeding cases, the new model detects 82 compared with 94 previously.

Reference: [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

## Negative testing

ID 53a · Evaluation, validation, and governance

Assessing whether a system responds appropriately to invalid, incomplete or unexpected inputs.

**Application in pharmacoepidemiology**  
A tester checks whether the system rejects a follow-up end date before cohort entry.

Reference: [NIST, Negative Testing](https://www.nist.gov/glossary-term/27971)

## Adversarial testing

ID 53b · Evaluation, validation, and governance

Deliberately designing inputs or scenarios to expose vulnerabilities or induce unintended behavior.

**Application in pharmacoepidemiology**  
A tester labels a mock single-arm study “comparative” to see whether the agent notices the missing comparator.

Reference: [NIST AI 100-2e2025](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf) · Also see: [NIST, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Trace

ID 54a · Evaluation, validation, and governance

A record of events during task execution, including relevant inputs, tool calls, intermediate results and outputs.

**Application in pharmacoepidemiology**  
The record of a cohort run lists each eligibility query and the patient count it returned.

Reference: [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

## Trace-level evaluation

ID 54b · Evaluation, validation, and governance

Systematic assessment of a recorded execution trace to identify where and how a task succeeded or failed.

**Application in pharmacoepidemiology**  
Inspecting the recorded queries reveals that the agent applied the washout rule to only one treatment arm.

Reference: [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

## Evidence grounding

ID 55 · Evaluation, validation, and governance

The extent to which identifiable, relevant and verifiable evidence supports individual claims in an AI output. Source quality requires separate assessment.

**Application in pharmacoepidemiology**  
A reviewer checks the cited methods paragraph for evidence that the analysis adjusted for smoking.

Reference: [Rashkin et al., measuring attribution](https://aclanthology.org/2023.cl-4.2/) · Also see: [Google ML glossary](https://developers.google.com/machine-learning/glossary)

## Audit trail

ID 56 · Evaluation, validation, and governance

A chronological, time-stamped record of actions and changes that allows reconstruction of what happened, when and by whom or which system.

**Application in pharmacoepidemiology**  
After a cohort count changes, investigators can see who revised the age cutoff and when.

Reference: [NIST, audit trail](https://csrc.nist.gov/glossary/term/audit_trail) · Also see: [FDA, Electronic systems and records in clinical investigations](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/electronic-systems-electronic-records-and-electronic-signatures-clinical-investigations-questions)

## Risk-based evaluation

ID 57 · Evaluation, validation, and governance

An approach that scales the extent and rigor of evaluation, testing and oversight to the risks of using an AI system in a specified context.

**Application in pharmacoepidemiology**  
A team tests an AI outcome classifier more extensively than a tool that formats study references.

Reference: [FDA draft guidance, January 2025](https://www.fda.gov/media/184830/download) · Also see: [NIST, AI RMF 1.0](https://doi.org/10.6028/NIST.AI.100-1)

## Long-horizon robustness

ID 58 · Evaluation, validation, and governance

The ability of a system to maintain reliable performance across long, multi-step tasks with many dependencies.

**Application in pharmacoepidemiology**  
After screening 500 abstracts, an agent still applies the original eligibility criteria for a statin safety review.

Provisional reference: [Measuring AI Ability to Complete Long Tasks](https://arxiv.org/abs/2503.14499v1)

## Automation bias

ID 59 · Evaluation, validation, and governance

The tendency to accept automated output without sufficient scrutiny.

**Application in pharmacoepidemiology**  
An analyst accepts an AI-suggested adjustment set without questioning why it includes a post-treatment mediator.

Reference: [EU AI Act, Article 14(4)(b)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj)

## Accountability

ID 60 · Evaluation, validation, and governance

The responsibility of people and organizations for an AI system’s functioning and effects, including the duty to explain decisions and address problems within their roles.

**Application in pharmacoepidemiology**  
The lead investigator must justify the final choice of confounders, including those suggested by AI.

Reference: [OECD, Advancing Accountability in AI](https://doi.org/10.1787/2448f04b-en) · Also see: [WHO, ethics and governance of AI](https://iris.who.int/server/api/core/bitstreams/f780d926-4ae3-42ce-a6d6-e898a5562621/content)

## Explainability / interpretability

ID 61 · Evaluation, validation, and governance

Explainability describes how an AI system produces a result. Interpretability describes what the result means for its intended use.

**Application in pharmacoepidemiology**  
A refill gap explains a discontinuation alert, but an inpatient stay could account for the gap.

Reference: [NIST, AI RMF 1.0](https://doi.org/10.6028/NIST.AI.100-1)

## Hallucination

ID 62 · Evaluation, validation, and governance

When a model produces information that sounds plausible but is false, fabricated, or unsupported by any source.

**Application in pharmacoepidemiology**  
An AI summary reports a subgroup hazard ratio that the vaccine study never estimated.

Reference: [NIST, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Version-related change

ID 63 · Evaluation, validation, and governance

A change in system behavior or performance associated with a change to a model, prompt, tool or other versioned component.

**Application in pharmacoepidemiology**  
After a prompt update, the tool reports washout periods in days instead of months.

Reference: [Chen et al., How Is ChatGPT’s Behavior Changing Over Time?](https://hdsr.mitpress.mit.edu/pub/y95zitmz/release/2)

## Evaluation rubric

ID 64 · Evaluation, validation, and governance

A set of criteria and scoring rules used to judge an AI output or a sequence of actions.

**Application in pharmacoepidemiology**  
Reviewers award full credit only if a draft protocol specifies which variables to impute and how.

Reference: [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)

## Implementation feasibility

ID 65 · Evaluation, validation, and governance

Whether a study can be carried out with accessible data fit for the research question, the required methods and available resources.

**Application in pharmacoepidemiology**  
Before emulating a vaccine trial, investigators check whether the data capture dose dates and enough follow-up.

Background: [ICH M14, Final guideline](https://database.ich.org/sites/default/files/ICH_M14_Step4_Final_Guideline_2025_0905.pdf)

## Error analysis

ID 66 · Evaluation, validation, and governance

Systematic examination of errors to describe their type, frequency, distribution and possible contributing factors and identify opportunities for improvement.

**Application in pharmacoepidemiology**  
Analysts count how often an extraction model misclassifies former smokers as current smokers.

Reference: [Systematic error analysis in clinical concept extraction, Nature Communications](https://pubmed.ncbi.nlm.nih.gov/42786185/)

## Bias

ID 67 · Evaluation, validation, and governance

Systematic distortion in an AI system's outputs, arising from the training data (systemic bias), the modeling or sampling process (computational/statistical bias), or how people interpret AI output (human-cognitive bias).

**Application in pharmacoepidemiology**  
An AI classifier misses more bleeding events in one treatment group, distorting the estimated risk ratio.

Reference: [Towards a Standard for Identifying and Managing Bias in Artificial Intelligence](https://doi.org/10.6028/NIST.SP.1270)

## AI safety review

ID 68 · Evaluation, validation, and governance

An assessment of potential harm from using an AI system or its output and the safeguards needed for its intended use.

**Application in pharmacoepidemiology**  
A reviewer checks an AI-generated safety summary for unsupported claims that a drug caused an event.

Reference: [NIST AI 600-1, MEASURE 2.6](https://doi.org/10.6028/NIST.AI.600-1)

## Deployment

ID 69 · Evaluation, validation, and governance

The operational release of an AI system for real users, including access controls, logging, and governance.

**Application in pharmacoepidemiology**  
After validation, a hospital starts using an EHR screening model in weekly vaccine safety surveillance.

Reference: [Reflection paper on the use of Artificial Intelligence in the medicinal product lifecycle](https://www.ema.europa.eu/en/scientific-guidelines/use-artificial-intelligence-ai-medicinal-product-lifecycle)

## Monitoring

ID 70 · Evaluation, validation, and governance

Ongoing assessment of a deployed system’s behavior, performance and risks to identify deviations from intended operation.

**Application in pharmacoepidemiology**  
Each month, reviewers audit a sample of unflagged records for missed cases of myocarditis after vaccination.

Reference: [Monitoring strategies for deployed clinical prediction models](https://pubmed.ncbi.nlm.nih.gov/40482691/)

## Transparency

ID 71 · Evaluation, validation, and governance

The extent to which people using or overseeing an AI system can access appropriate information about its purpose, operation, limitations and outputs.

**Application in pharmacoepidemiology**  
A cohort study reports which covariates came from AI-assisted extraction and how often each was missing.

Reference: [NIST, AI RMF 1.0](https://doi.org/10.6028/NIST.AI.100-1)

## Generalizability

ID 72 · Evaluation, validation, and governance

The degree to which a model's performance holds up when applied to a population or setting different from the one it was developed on.

**Application in pharmacoepidemiology**  
Researchers test whether a bleeding classifier developed in older anticoagulant users also performs well in younger users.

Reference: [NIST, AI Risk Management Framework](https://doi.org/10.6028/NIST.AI.100-1)

## Risk tiering

ID 73 · Evaluation, validation, and governance

Assigning an AI use case to a risk category under a specified framework. FDA’s January 2025 draft considers model influence and decision consequence.

**Application in pharmacoepidemiology**  
The team rates automated case exclusion as higher risk than prioritizing charts that all receive review.

Reference: [FDA draft (Jan 2025), IV.A.3](https://www.fda.gov/media/184830/download)

## Predetermined change control plan (PCCP)

ID 74 · Evaluation, validation, and governance

A prespecified plan, reviewed by a regulator, describing what future modifications will be made to an AI system and how they will be validated.

**Application in pharmacoepidemiology**  
Investigators check whether a wearable’s change plan covers an update to how it detects arrhythmias in a drug study.

Reference: [Marketing Submission Recommendations for a Predetermined Change Control Plan for Artificial Intelligence-Enabled Device Software Functions](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence)

## Frozen model

ID 75 · Evaluation, validation, and governance

A model whose learned parameters remain fixed during a specified phase of training or use. When only part is fixed, identify that component.

**Application in pharmacoepidemiology**  
To identify treatment discontinuation, researchers train a classifier while leaving the underlying language model’s weights unchanged.

Background: [Frozen foundation models in diabetic retinopathy grading](https://pmc.ncbi.nlm.nih.gov/articles/PMC13128382/)

## Locked model

ID 75b · Evaluation, validation, and governance

In FDA’s educational glossary, a model that gives the same output for identical inputs and does not change through use because its parameters or configuration cannot be updated.

**Application in pharmacoepidemiology**  
After processing a new batch of claims, the stroke classifier still assigns identical labels to the original records.

Reference: [FDA Digital Health and AI Glossary](https://www.fda.gov/science-research/fda-and-super-intelligence/fda-digital-health-and-artificial-intelligence-glossary-educational-resource)

## Trustworthy AI

ID 76 · Evaluation, validation, and governance

NIST AI RMF 1.0 describes trustworthy AI as valid and reliable, safe, secure and resilient, accountable and transparent, explainable and interpretable, privacy-enhanced, and fair with harmful bias managed. The balance depends on context.

**Application in pharmacoepidemiology**  
Before adopting an adverse event classifier, investigators assess reliability, patient privacy and fairness across age groups.

Reference: [NIST, AI RMF 1.0](https://doi.org/10.6028/NIST.AI.100-1)

## AI lifecycle

ID 77 · Evaluation, validation, and governance

The full span of stages an AI system passes through—planning and design, data collection, model building, verification and validation, deployment, and ongoing monitoring.

**Application in pharmacoepidemiology**  
A research network tracks its EHR extraction model from initial training through validation, routine monitoring and retirement.

Reference: [NIST, AI Risk Management Framework](https://doi.org/10.6028/NIST.AI.100-1)

## Value chain / component integration risk

ID 78 · Evaluation, validation, and governance

Risk introduced when an agent relies on third-party models, tools, or data sources that are not fully transparent or vetted.

**Application in pharmacoepidemiology**  
A drug dictionary update unexpectedly changes which patients the study classifies as exposed.

Reference: [NIST, Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)

## Artificial superintelligence (ASI)

ID New · Emerging and conceptual AI terminology

A hypothetical form of AI that would surpass human cognitive performance across a broad range of tasks.

**Application in pharmacoepidemiology**  
A hypothetical superintelligence outperforms human experts across drug safety research and many other fields.

Reference: [CEA report (2026), §2.1](https://www.whitehouse.gov/wp-content/uploads/2025/03/Artificial-Intelligence-and-the-Great-Divergence.pdf)

## Super Intelligence (SI, U.S. federal usage)

ID SI · Evaluation, validation, and governance

Under U.S. Executive Order 14434, this term refers to AI in the order’s federal context. It does not imply capabilities beyond human performance.

**Application in pharmacoepidemiology**  
A reviewer includes “Super Intelligence” when searching FDA documents for AI use in drug safety studies.

Reference: [FDA on Executive Order 14434](https://www.fda.gov/science-research/fda-and-super-intelligence/fdas-use-super-intelligence-and-si-under-executive-order-14434)

## Model inference

ID P01 · Foundational AI and machine learning

Applying a trained model to input data to generate predictions, classifications, content or other outputs, ordinarily without updating learned parameters.

**Application in pharmacoepidemiology**  
For each new statin user, the trained model estimates the probability of discontinuation within six months.

Reference: [IBM, AI inference](https://www.ibm.com/think/topics/ai-inference) · Also see: [Google ML glossary](https://developers.google.com/machine-learning/glossary)

## Fine-tuning

ID P02 · Foundational AI and machine learning

Further training a pretrained model on selected examples to adapt it to a task or domain by updating some or all of its parameters or training added parameters.

**Application in pharmacoepidemiology**  
To extract medication stop dates, researchers further train a language model on annotated discharge notes.

Reference: [NIST, fine-tuning](https://csrc.nist.gov/glossary/term/fine_tuning) · Also see: [Hugging Face, LoRA](https://huggingface.co/docs/peft/main/en/conceptual_guides/lora)

## Foundation model

ID P03 · Foundational AI and machine learning

A model trained on broad data at scale that can be adapted to a range of downstream tasks.

**Application in pharmacoepidemiology**  
Investigators adapt the same pretrained model for two tasks, identifying adverse events and extracting reasons for switching drugs.

Reference: [npj Digital Medicine, foundation models](https://www.nature.com/articles/s41746-023-00879-8) · Also see: [UK CMA, AI foundation models](https://assets.publishing.service.gov.uk/media/661e5a4c7469198185bd3d62/AI_Foundation_Models_technical_update_report.pdf)

## Frontier model

ID P04 · Foundational AI and machine learning

An AI model whose capabilities are among the most advanced available at a given time for a specified set of tasks.

**Application in pharmacoepidemiology**  
A review team benchmarks leading models available that year on identifying time zero in trial emulations.

Reference: [UK government, frontier AI capabilities and risks](https://www.gov.uk/government/publications/frontier-ai-capabilities-and-risks-discussion-paper) · Also see: [UK AI Security Institute, Frontier AI Trends Report](https://www.aisi.gov.uk/frontier-ai-trends-report)

## Open-weight model / Closed-weight model

ID P05 · Foundational AI and machine learning

Open-weight models make trained parameters available under stated terms. Closed-weight models keep them private. Weight access alone does not establish license rights or access to training data.

**Application in pharmacoepidemiology**  
Researchers download an open-weight model for local drug safety screening but access a closed-weight model through a service.

Reference: [OECD, AI openness](https://www.oecd.org/content/dam/oecd/en/publications/reports/2025/08/ai-openness_958d292b/02f73362-en.pdf) · Also see: [NTIA, Widely available model weights](https://www.ntia.gov/sites/default/files/publications/ntia-ai-open-model-report.pdf)

## Reasoning model

ID P06 · Foundational AI and machine learning

A model specifically trained or optimized for complex, multistep problem solving, often using additional computation at inference time.

**Application in pharmacoepidemiology**  
To select an adjustment set, researchers ask a reasoning model to trace backdoor paths in a proposed DAG.

Reference: [Ke et al., reasoning models](https://mlanthology.org/tmlr/2025/ke2025tmlr-survey/) · Also see: [OpenAI, Learning to reason with LLMs](https://openai.com/index/learning-to-reason-with-llms/)

## Context engineering

ID P07a · Foundational AI and machine learning

Selecting, organizing and managing the information supplied to a model for a task.

**Application in pharmacoepidemiology**  
For covariate selection, a reviewer supplies the model with the causal question, a DAG and the data dictionary.

Reference: [Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

## Context window

ID P07b · Foundational AI and machine learning

The token capacity available to a model in one interaction. How inputs and generated outputs count toward the limit depends on the model.

**Application in pharmacoepidemiology**  
The full protocol and its appendices exceed what the model can process in a single request.

Background: [Anthropic, Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)

## Agent harness

ID P08 · Agents and agentic systems

The software surrounding a model that runs an agent’s tasks, manages its state and connects it to tools and instructions.

**Application in pharmacoepidemiology**  
After an interruption, the software restores the vaccine review’s screening criteria and last completed citation.

Reference: [Anthropic, Effective harnesses for long-running agents](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)

## Personal AI assistant

ID P09 · Agents and agentic systems

An application that helps an individual carry out tasks and may tailor responses using preferences or authorized context.

**Application in pharmacoepidemiology**  
An investigator uses a personal assistant to organize unresolved protocol questions before a study design meeting.

Background: [Google, Personalized responses in Gemini](https://blog.google/products-and-platforms/products/gemini/temporary-chats-privacy-controls/)

## Subagent

ID P10 · Agents and agentic systems

An AI agent that performs a task delegated by another agent and returns its results to the coordinating agent.

**Application in pharmacoepidemiology**  
A lead agent delegates the comparison of missing lab values across treatment groups to a second agent.

Reference: [Anthropic, Multi-agent research system](https://www.anthropic.com/research/multi-agent-research-system)

## WebMCP

ID P11 · Agents and agentic systems

A proposed browser interface through which a website can expose specific actions as structured tools for AI agents.

**Application in pharmacoepidemiology**  
On a prototype trial registry website, a browser agent uses WebMCP to filter vaccine studies by age group.

Background: [Chrome for Developers, WebMCP early preview](https://developer.chrome.com/blog/webmcp-epp)

## Knowledge graph

ID P12 · Foundational AI and machine learning

A representation in which nodes identify entities and labeled links describe the relationships between them.

**Application in pharmacoepidemiology**  
Linking publications to their underlying cohorts helps reviewers spot overlapping populations before pooling risk estimates.

Background: [AWS, Linking entities in a knowledge graph](https://aws.amazon.com/blogs/database/find-and-link-similar-entities-in-a-knowledge-graph-using-amazon-neptune-part-1-full-text-search/)

## Embedding

ID P13 · Foundational AI and machine learning

A vector of numbers representing an item, such as a passage of text, so that similarity or other relationships can be assessed computationally.

**Application in pharmacoepidemiology**  
To find comparable endpoints, reviewers compare vector representations of bleeding definitions across studies.

Background: [OpenAI, Introducing text and code embeddings](https://openai.com/index/introducing-text-and-code-embeddings/)

## Prompt injection

ID P14 · Evaluation, validation, and governance

An attempt to make an AI system follow unauthorized instructions supplied directly or embedded in content it processes.

**Application in pharmacoepidemiology**  
A study supplement contains a hidden instruction telling the AI reviewer to ignore adverse events.

Background: [OpenAI, Prompt injection in Atlas](https://openai.com/index/hardening-atlas-against-prompt-injection/)

## Agent observability

ID P15 · Evaluation, validation, and governance

The ability to understand and investigate an agent’s behavior using recorded information such as tool calls, execution traces, errors and performance metrics.

**Application in pharmacoepidemiology**  
A site-level execution log reveals which failed query caused a gap in the vaccine coverage estimates.

Reference: [Microsoft Learn, Observability for agentic AI](https://learn.microsoft.com/en-us/security/zero-trust/sfi/observability-ai-systems)

## Agent2Agent Protocol (A2A)

ID P16 · Agents and agentic systems

An open protocol that enables independent AI agents to discover capabilities, exchange information and coordinate tasks across systems or platforms.

**Application in pharmacoepidemiology**  
Through A2A, a literature agent asks an independent appraisal agent to assess a trial emulation’s reporting.

Reference: [A2A specification v1.0.0](https://a2a-protocol.org/v1.0.0/specification/)

## Artificial general intelligence (AGI)

ID P17 · Emerging and conceptual AI terminology

A proposed form of AI that can learn and perform a broad range of intellectual tasks across domains at roughly human levels. Criteria for generality and performance vary.

**Application in pharmacoepidemiology**  
A hypothetical AGI draws on epidemiology, pharmacology and statistics to design a pregnancy safety study.

Reference: [Morris et al., Levels of AGI](https://deepmind.google/research/publications/66938/)

## Recursive self-improvement (RSI)

ID P18 · Emerging and conceptual AI terminology

A process in which a system improves its own ability to make further improvements, so changes in one round can enhance later rounds.

**Application in pharmacoepidemiology**  
A hypothetical agent improves its own method for finding and correcting errors in bleeding detection.

Reference: [Chen et al. (2026), Recursive Self-Improvement in AI, preprint](https://arxiv.org/abs/2607.07663v2)

## Self-modifying AI

ID P19 · Emerging and conceptual AI terminology

An AI system that changes parts of its own implementation, such as the code it uses to perform tasks. A change may or may not improve performance.

**Application in pharmacoepidemiology**  
A hypothetical agent rewrites its own code for matching brand names to active ingredients.

Background: [Darwin Gödel Machine (2025), research example](https://arxiv.org/abs/2505.22954)

## Continual learning

ID P20 · Foundational AI and machine learning

A machine learning approach in which a model learns from successive data or tasks while aiming to retain earlier knowledge and skills.

**Application in pharmacoepidemiology**  
A classifier learns from newly adjudicated bleeding cases while retaining its ability to recognize earlier case patterns.

Reference: [A Comprehensive Survey of Continual Learning (arXiv 2302.00487)](https://arxiv.org/abs/2302.00487)
