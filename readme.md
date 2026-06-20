# scaffold

**the toolkit that vibe coders trust.**

ai coding assistants help you write, but they don't help you own what you build. no audit trail, no shared memory, no way to prove your process. scaffold fixes that by storing every review, debug session, doc, prompt, and skill permanently on [0G](https://0g.ai)'s decentralized storage network.

built for the [0G Zero Cup](https://0g.ai/arena/zero-cup).

---

## what's inside

| tool | what it does |
|---|---|
| **code reviewer** | paste any code, get a structured ai audit with severity rated issues (critical / high / medium / low), suggested fixes, and a permanent shareable report. includes a roast mode for when you want the truth with attitude. |
| **debugger** | paste an error, get the fix. every solution joins a shared, permanent knowledge base built by every developer who uses scaffold. |
| **docs generator** | paste a function, module, or file, get clean mintlify quality documentation out. stored forever, never disappears when you close the tab. |
| **commit message generator** | paste a diff or describe your changes in plain english, get short, detailed, and conventional commits formatted message options. |
| **prompt registry** | publish and discover system prompts. versioned, permanently stored, with provable authorship. |
| **skills registry** | publish and install hallmark style rule sets for your ai coding assistant, covering design opinions, code standards, and testing patterns. |

every output ends with the same guarantee: **stored on 0G, verifiable, yours.**

---

## why 0G

scaffold uses 0G's decentralized storage network as its permanent memory layer. when you store a review, doc, or prompt:

- it's written to 0G storage and verified via merkle proof
- you get a root hash and a shareable link (`scaffold.app/r/{rootHash}`)
- anyone can independently verify the record on [storage scan](https://storagescan.0g.ai)
- nothing lives on a server we control, it can't be taken down, edited, or lost

no central database holding your dev history hostage. no login required to use it, your local session is enough to start, and everything you choose to store becomes permanently retrievable by anyone with the link.

---

## tech stack

- **frontend** - next.js, tailwind css, hugeicons
- **ai** - claude api for code review, debugging, doc generation, and commit messages
- **storage** - [0G storage ts sdk](https://docs.0g.ai) (`@0gfoundation/0g-storage-ts-sdk`), `ethers`
- **session** - localstorage, no wallet connect, no account required

---

## getting started

```bash
git clone https://github.com/MilanCodesWebsites/scaffold.git
cd scaffold
pnpm add
```

create a `.env.local` file:

```bash
# Google Gen AI (Gemini) Credentials
# Obtain your key from Google AI Studio: https://aistudio.google.com/
GEMINI_API_KEY=your-gemini-api-key

# DeepSeek API Credentials
# Obtain your key from DeepSeek Developer Platform: https://platform.deepseek.com/
DEEPSEEK_API_KEY=deepseek-api-key
DEEPSEEK_API_URL=https://api.deepseek.com/v1

# 0G Storage EVM Private Key (Server-side only) 
# Ensure this wallet is funded with 0G tokens on the testnet to cover gas fees
ZG_PRIVATE_KEY=your-0g-wallet-key

```

> get testnet tokens for `ZG_PRIVATE_KEY` at [faucet.0g.ai](https://faucet.0g.ai) before uploading.

run locally:

```bash
pnpm dev
```

open [http://localhost:3000](http://localhost:3000).

---

## how storage works

```
paste code → ai generates output → click "store permanently"
    → uploaded to 0G storage → root hash returned
    → shareable link generated (scaffold.app/r/{rootHash})
    → verify anytime at storagescan.0g.ai
```

all 0G sdk calls happen server side. your private key never touches the client.

---

## roadmap

- [x] code reviewer + roast mode
- [x] 0G storage integration
- [x] onboarding flow
- [x] debugger with shared public knowledge base
- [x] docs generator
- [x] commit message generator
- [x] prompt registry
- [x] skills registry

---

## team

built by Prince.

---

## license

MIT