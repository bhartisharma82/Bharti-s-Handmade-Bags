# PROJECT CONTINUITY, BACKUP & AI HANDOVER PROTOCOL

I want you to perform a complete backup and documentation of the project we are currently working on.

**IMPORTANT CONTEXT:**
I am using Claude's free subscription, which has usage limits. Sometimes my available tokens run out in the middle of development. I need a reliable way to preserve all our progress so that I can resume working after my usage limit refreshes or transfer the unfinished project to another AI model (such as ChatGPT, Gemini, or another Claude session).

Your job is to prepare a complete, self-contained project handover package.

## 1. Analyse the entire project

Review all the available conversation context, project instructions, uploaded files, existing code, and work completed so far.

Identify and document:

- The original purpose and vision of the project.
- All features and functionalities requested.
- Features already implemented and working.
- Features partially implemented.
- Features that are still pending.
- Bugs, errors, and technical problems encountered.
- Solutions and fixes already attempted.
- Important design decisions and the reasoning behind them.
- Technologies, frameworks, libraries, dependencies and versions used.
- Project structure and the purpose of every important file.
- Current development stage.

Do not assume that a feature is completed just because we discussed it. Verify it against the latest available project files.

## 2. Create a complete project backup

Collect ALL available project files and organise them into a single ZIP archive.

The archive must contain:

- Latest source code.
- HTML, CSS and JavaScript files, if applicable.
- Python, Java or other programming files, if applicable.
- Images, icons, logos and other assets.
- 3D models, textures and related resources.
- Configuration files.
- Dependency and package files.
- Database schemas or necessary database files, if applicable.
- Documentation.
- Any other resources necessary to continue development.

IMPORTANT:
- Include the latest versions of every file.
- Do not overwrite working files with older versions.
- Do not omit unfinished files.
- Preserve the existing folder structure.
- Do not include unnecessary cache files, temporary files or massive generated folders.
- Do not include API keys, passwords, access tokens or other secrets. Replace sensitive values with placeholders and document the required environment variables.
- Make sure the ZIP archive is usable and not corrupted.

If some files are inaccessible or missing, explicitly list them instead of pretending they have been backed up.

## 3. Create PROJECT_MASTER_CONTEXT.md

Inside the project folder, create a detailed Markdown document named:

PROJECT_MASTER_CONTEXT.md

This document will act as the project's permanent memory.

Include these sections:

1. Project overview.
2. Original user requirements.
3. Complete feature list.
4. Implemented features.
5. Partially implemented features.
6. Pending tasks.
7. Known bugs and errors.
8. Technology stack.
9. Complete folder and file structure.
10. Important file descriptions.
11. Design system, colour palette, typography and UI guidelines.
12. Architecture and application workflow.
13. Dependencies and installation instructions.
14. How to run the project locally.
15. Development decisions and their reasoning.
16. Important conversation decisions that should not be lost.
17. Exact current development status.
18. Immediate next steps.
19. Instructions for another AI model taking over this project.

Be extremely specific. Avoid generic statements.

## 4. Create AI_HANDOVER_PROMPT.md

Create another file called AI_HANDOVER_PROMPT.md.

Write a ready-to-use prompt that I can paste into another AI model along with the ZIP archive.

The prompt must instruct the new AI to:

- Read PROJECT_MASTER_CONTEXT.md first.
- Inspect the entire project directory.
- Understand the existing architecture before making changes.
- Identify the latest working implementation.
- Continue from the exact unfinished development stage.
- Follow all previously established requirements and design decisions.
- Avoid rewriting or rebuilding completed features.
- Avoid deleting or replacing existing working code unnecessarily.
- Fix existing issues before introducing unrelated changes.
- Maintain consistency with the original project.
- Ask me for clarification only when genuinely necessary.

The new AI must behave as if it is taking over an ongoing project from another developer, NOT starting a new project.

## 5. Create DEVELOPMENT_LOG.md

Record the project's development history.

Include:
- Major milestones.
- Features implemented in chronological order, where known.
- Important changes.
- Bugs encountered and their solutions.
- Unresolved issues.
- Last successful state.
- What was being worked on immediately before this backup.

Clearly distinguish confirmed facts from assumptions.

## 6. Create NEXT_STEPS.md

Prepare a prioritised development roadmap.

Divide it into:

- Critical unfinished tasks.
- High-priority improvements.
- Medium-priority improvements.
- Optional future features.

For each task, explain:
- What needs to be done.
- Which files are likely involved.
- Dependencies or prerequisites.
- Expected outcome.
- Whether it is already partially implemented.

## 7. Validate the backup

Before finishing:

- Check that the important files are present.
- Check that the folder structure is preserved.
- Check that the documentation matches the actual code.
- Check that no unfinished work has accidentally been omitted.
- Verify that the ZIP file can be opened.
- Provide the final archive size and file count if possible.

## 8. Final deliverables

I expect the following files:

1. PROJECT_BACKUP.zip — Complete project backup.
2. PROJECT_MASTER_CONTEXT.md — Complete project memory.
3. AI_HANDOVER_PROMPT.md — Prompt for another AI model.
4. DEVELOPMENT_LOG.md — Development history.
5. NEXT_STEPS.md — Remaining development roadmap.

You may also include additional documentation if necessary.

## 9. Important final instructions

Do not simply give me a summary in the conversation.

I specifically need actual downloadable files.

If your environment supports file creation and ZIP compression, create the archive and provide a download link.

If you cannot create a ZIP directly, provide the complete project files in an organised downloadable alternative and clearly explain the limitation.

Do not claim that files have been backed up unless you have actually created them.

**MOST IMPORTANT:**

My objective is to NEVER lose development progress because of Claude's free usage limits.

I should be able to upload PROJECT_BACKUP.zip and PROJECT_MASTER_CONTEXT.md into a completely new AI conversation and continue developing from precisely where we stopped, without having to explain the entire project again.

Take your time, inspect everything carefully, and prioritise completeness and accuracy over speed.