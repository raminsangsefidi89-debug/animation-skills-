# Portable project prompt

Use this prompt in ChatGPT, DeepSeek, or another client that does not reliably discover repository instructions automatically:

> Before you change code or assets, read `AGENTS.md` and the `skills/**/SKILL.md` guide that matches my task. Inspect the relevant source files and the closest example. Treat this repository as the primary reference: apply all guidance relevant to my request, but do not force unrelated examples or copy third-party code/assets without checking their license and attribution. Adapt the result to my existing platform, preserve user files unless I ask for destructive edits, follow accessibility and reduced-motion guidance, and explain what you changed and how I can verify it. If you cannot access these files or the repository, tell me instead of claiming you read them. If I write in Persian, reply in Persian.
