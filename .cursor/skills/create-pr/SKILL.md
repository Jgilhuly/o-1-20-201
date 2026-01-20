---
name: create-pr
description: Assist with creating pull requests by summarizing changes from commit history and generating structured PR descriptions following team conventions.
---

# Create PR Skill

Helps create well-structured pull requests by analyzing commit history and generating comprehensive PR descriptions.

## When to Use

- Use this skill when you have commits ready to push and want to create a PR
- Use when you need help writing a clear PR description
- Use when you want to ensure PRs follow team conventions

## Instructions

1. **Check current branch**: Run `git branch` to see your current branch name. Ensure you're on the feature branch, not main/master.

2. **Review commit history**: Run `git log main..HEAD` (or `git log master..HEAD`) to see commits that will be included in the PR. This shows:
   - Number of commits
   - Commit messages
   - Authors
   - Date range

3. **Examine the changes**: Run `git diff main...HEAD` (or `git diff master...HEAD`) to see all changes that will be included:
   - Files changed
   - Lines added/removed
   - Overall scope of changes

4. **Push the branch**: Ensure your branch is pushed to remote:
   ```bash
   git push origin <branch-name>
   ```

5. **Generate PR title**: Create a concise title (max 72 chars) that summarizes the main change:
   - Use imperative mood
   - Include the main feature/fix name
   - Examples:
     - `feat: Add health dashboard with Oura-inspired widgets`
     - `fix: Correct color values in dark theme`
     - `refactor: Extract reusable ScoreRing component`

6. **Write PR description**: Structure the description with:

   **Summary** (2-3 sentences):
   - What this PR does
   - Why it's needed
   - High-level impact

   **Changes Made**:
   - List of key changes (use bullet points)
   - Files/components affected
   - New features added

   **Testing**:
   - How to test the changes
   - What was verified
   - Screenshots (if UI changes)

   **Checklist**:
   - [ ] Code follows project style guidelines
   - [ ] Self-review completed
   - [ ] Comments added for complex logic
   - [ ] Documentation updated (if needed)
   - [ ] No new warnings introduced

7. **Add labels/tags**: Suggest appropriate labels based on the PR type:
   - `enhancement` for new features
   - `bug` for fixes
   - `documentation` for docs changes
   - `refactor` for code improvements

8. **Create the PR**: Use GitHub CLI or web interface:
   ```bash
   gh pr create --title "PR Title" --body "PR Description"
   ```
   Or provide instructions for creating via GitHub web UI.

## PR Description Template

```markdown
## Summary
Brief description of what this PR accomplishes and why.

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
- How to test
- What was verified
- Screenshots (if applicable)

## Related Issues
Closes #123
```

## Best Practices

- Keep PRs focused on a single feature/fix
- Write clear, descriptive commit messages (they become PR history)
- Include context about why changes were made
- Add screenshots for UI changes
- Reference related issues/PRs
- Keep PR size manageable (prefer multiple small PRs over one large one)
