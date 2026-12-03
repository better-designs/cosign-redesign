# Ask Cosign, redesigned

A redesign concept of the [Ask Cosign](https://cosign.co/ask) results page, built with the [Better Design](https://better-design.com) MCP on Cosign's own design tokens.

## What changes

- The matches read as one ranked list at full width, so each person's reason to talk to them is readable without truncation.
- Each match has two clear next steps: ask for an intro, or save to a list.
- Choosing a person opens their profile beside the conversation, with an intro request drafted from both profiles that you edit before sending.
- The context Cosign took from your profile shows as small tags under your question, not as pasted text.
- One-tap refinements narrow the results without retyping the question.

## Run it

```bash
bun install
bun run dev
```

Then open http://127.0.0.1:5193.

## Built with

Vite, React 19 and Tailwind v4. Colours, type, radius and the blue glow come from cosign.co's own tokens, saved as the Better Design design system at https://better-design.com/projects/043576e4-13aa-4330-b1b9-9efd470a0a99. The screens are built from that system's Sidebar, Button, Badge, Avatar, Input, Textarea, Sheet and Separator, with Iconoir icons.

This is an unofficial concept. It is not affiliated with Cosign or a16z. The three people shown are the public profiles Cosign returned for the sample question.
