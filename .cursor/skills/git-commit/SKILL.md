---
name: git-commit
description: Create well-formatted conventional commits by analyzing staged changes and suggesting appropriate commit messages following conventional commit standards.
---

# Git Commit Skill

Helps create properly formatted conventional commits by analyzing staged changes and generating appropriate commit messages.

## When to Use

- Use this skill when you have staged changes and need to create a commit
- Use when you want to ensure commits follow conventional commit standards
- Use when you need help crafting descriptive commit messages

## Instructions

1. **Check for staged changes**: First, run `git status` to see what files are staged for commit.

2. **Analyze the changes**: Review the staged files to understand what type of change was made:
   - `feat`: A new feature
   - `fix`: A bug fix
   - `docs`: Documentation only changes
   - `style`: Code style changes (formatting, missing semi colons, etc.)
   - `refactor`: Code refactoring without changing functionality
   - `perf`: Performance improvements
   - `test`: Adding or updating tests
   - `chore`: Changes to build process or auxiliary tools
   - `ci`: Changes to CI configuration files and scripts

3. **Examine the diff**: Run `git diff --cached` to see the actual changes. This helps determine:
   - The scope of the change (which component/file was affected)
   - The nature of the change (addition, modification, deletion)
   - Breaking changes (if any)

4. **Generate commit message**: Create a commit message following this format:
   ```
   <type>(<scope>): <subject>

   <body>

   <footer>
   ```

   Where:
   - **type**: The type of change (feat, fix, etc.)
   - **scope**: Optional, the area of the codebase affected (e.g., component name, module)
   - **subject**: Short description (imperative mood, no period, max 50 chars)
   - **body**: Optional, detailed explanation (wrap at 72 chars)
   - **footer**: Optional, for breaking changes or issue references

5. **Examples**:
   - `feat(dashboard): add heart rate widget with trend chart`
   - `fix(theme): correct Oura teal color value in CSS variables`
   - `refactor(components): extract ScoreRing into reusable component`
   - `style: format code with prettier`

6. **Create the commit**: Use `git commit -m "message"` for simple commits, or `git commit` to open editor for multi-line messages.

7. **Verify**: After committing, confirm the commit was created correctly with `git log -1`.

## Best Practices

- Keep subject lines concise and descriptive
- Use imperative mood ("add" not "added" or "adds")
- Reference issues/PRs in footer when applicable: `Closes #123`
- For breaking changes, include `BREAKING CHANGE:` in footer
- Group related changes together in a single commit
