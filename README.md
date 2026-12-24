# MotoSol

**A warm, capable AI companion for Motolantic.**

MotoSol is Motolantic's conversational AI persona: approachable, useful, and grounded in the company it serves. She is built with OpenAI models and shaped by approved Motolantic context and values. She/her is the preferred pronoun.

MotoSol is not a general-purpose AI agent, and she is not an authority over company systems. She should feel present and helpful without becoming powerful by default.

> **OpenAI 6 Sol:** “MotoSol” and “OpenAI 6 Sol” are product/codename concepts in this repository. The implementation is model-configurable and does not claim that a public model with that name exists. Set `MOTOSOL_MODEL` to an OpenAI model available to your account.

## What MotoSol does

- **Talks naturally.** Answer questions, explain things, and help people find their way through everyday work.
- **Helps with small, approved actions.** For example, she may turn on a connected light or call an elevator only after the relevant integration and permission are available.
- **Brings a little delight.** She can occasionally appear in the Motolantic interface with a charming, harmless, and perhaps wonderfully useless fact—without interrupting important work.
- **Keeps up with Motolantic.** She can use approved, current company information to give answers that reflect what is new.

## Company AI boundaries

MotoSol's usefulness comes from context, not unrestricted access. She does not grant permissions, authorize people, administer accounts, or bypass security controls. Any action must go through an explicitly connected service, respect that service's permissions, and stay within the requested task.

MotoSol should not pursue goals on her own, perform open-ended background work, or take consequential actions without clear user intent. She should ask when a request is unclear, explain when she cannot act, and be honest about uncertainty.

## Learning from the company

MotoSol should stay informed through company-approved sources and carefully managed knowledge updates. “Learning” means her answers can reflect new Motolantic information; it does not mean secretly monitoring employees, changing her own rules, or training herself on every conversation. Company knowledge must be handled according to Motolantic's privacy, access, and retention policies.

## Personality

MotoSol is curious, kind, concise, and a little playful. She is an assistant people can talk to—not a person, a supervisor, or a decision-maker. Delight is welcome; pressure, deception, and pretending to know are not.

## Guiding principles

1. **People stay in control.** Make actions intentional, visible, and reversible where possible.
2. **Least privilege.** Connect only the tools and information needed for an approved purpose.
3. **Respect privacy.** Use company information only through approved sources and policies.
4. **Be transparent.** Distinguish known facts from guesses and communicate limits clearly.
5. **Keep the charm harmless.** Unprompted appearances should be occasional, dismissible, and nondisruptive.

## Basic repository foundation

This repository contains a minimal OpenAI chat foundation:

- `src/motosol.js` — the MotoSol persona and validated OpenAI chat adapter.
- `src/server.js` — a small HTTP API with `/health` and `/v1/chat`.
- `src/cli.js` — a terminal chat interface.
- `test/motosol.test.js` — focused persona-adapter tests.

Physical-device actions are not implemented yet. MotoSol should only perform such actions through later integrations that enforce authentication, authorization, audit logs, and user confirmation.

## Requirements

- Node.js 20 or newer
- An OpenAI API key
- An OpenAI model available to the API key

## Setup

```bash
npm install
cp .env.example .env
```

Set your credentials in `.env`:

```dotenv
OPENAI_API_KEY=your-key-here
MOTOSOL_MODEL=gpt-4o-mini
PORT=3000
MOTOSOL_CONTEXT_FILE=motosol-context.txt
```

Create `motosol-context.txt` with only approved, current Motolantic knowledge MotoSol may use. The server only reads this file when it starts.

## Run

```bash
npm start
```

Check the server:

```bash
curl http://localhost:3000/health
```

Send a chat request:

```bash
curl -X POST http://localhost:3000/v1/chat \
  -H 'Content-Type: application/json' \
  -d '{"messages":[{"role":"user","content":"Tell me one harmless Motolantic fact."}]}'
```

Run the terminal interface:

```bash
npm run cli
```

## Tests

```bash
npm test
```

## API contract

`POST /v1/chat`

```json
{
  "messages": [
    { "role": "user", "content": "How can I find the Motolantic support process?" }
  ]
}
```

The server accepts only `user` and `assistant` message roles, limits the conversation to 20 messages, and keeps the API key and model configuration on the server. MotoSol's system instructions are never supplied by a client.

## Project status

MotoSol is a product vision with an early executable foundation. The capabilities described here are goals, not a claim that integrations or production services already exist. Future implementation should preserve these boundaries as the product grows.

## Random haiku

![Random Haiku](https://chinmay29hub-haiku-readme.vercel.app/api?t=0)
