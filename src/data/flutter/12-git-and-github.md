## 1. What is Version Control?

Version control is a system used to track changes in source code over time.

**Why do we use it?**

- Track code changes.
- Restore previous versions.
- Work with multiple developers.
- Maintain project history.
- Manage different features using branches.

## 2. What is Git?

Git is a distributed version control system.

It tracks changes in files and stores project history through commits.

**Important features:**

- Version tracking.
- Branching and merging.
- Collaboration.
- Conflict resolution.
- Rollback to previous versions.

## 3. What is GitHub?

GitHub is an online platform used to host Git repositories.

### Git vs GitHub

| Git | GitHub |
|---|---|
| Version control system | Code hosting platform |
| Works locally | Works online |
| Tracks code changes | Hosts repositories |
| Supports branches and commits | Supports Pull Requests and collaboration |

Other Git hosting platforms include GitLab and Bitbucket.

## 4. Important Git Terminology

- **Repository:** Project folder tracked by Git.
- **Commit:** A saved snapshot of changes.
- **Branch:** Separate line of development.
- **Merge:** Combines changes from different branches.
- **Clone:** Downloads a remote repository.
- **Push:** Uploads local commits to remote.
- **Pull:** Fetches and integrates remote changes.
- **Fetch:** Downloads remote changes without integrating them.
- **Conflict:** Happens when Git cannot automatically combine changes.
- **Remote:** A reference to another repository, usually hosted online.
- **HEAD:** Refers to the current checkout, usually the current branch's latest commit.

## 5. Git Workflow

Git has three important areas:

1. Working Directory – Where you modify files.
2. Staging Area – Where you prepare changes for commit.
3. Local Repository – Where commits are stored.

**Basic workflow:**

```text
Working Directory
       ↓
   git add
       ↓
  Staging Area
       ↓
  git commit
       ↓
 Local Repository
       ↓
   git push
       ↓
 Remote Repository (GitHub)
```

## 6. Important Git Commands

### A. Configuration

```bash
git config --global user.name "Your Name"

git config --global user.email "your@email.com"

git config --list
```

### B. Create and Clone Repository

```bash
git init
```

Initializes a Git repository in the current folder.

```bash
git clone <repository-url>
```

Downloads an existing repository.

### C. Check Repository Status

```bash
git status
```

Shows modified, staged, and untracked files.

```bash
git log
```

Shows commit history.

```bash
git log --oneline
```

Shows a compact commit history.

### D. Add and Commit Changes

```bash
git add .
```

Stages all changes in the current directory.

```bash
git add filename.dart
```

Stages a specific file.

```bash
git commit -m "Added login functionality"
```

Creates a commit.

### E. Push and Pull

```bash
git push
```

Uploads local commits to the remote branch.

```bash
git pull
```

Fetches and integrates remote changes.

```bash
git fetch
```

Downloads remote changes without integrating them into the current branch.

### F. Remote Commands

```bash
git remote -v
```

Shows configured remote repositories.

```bash
git remote add origin <repository-url>
```

Adds a remote repository named origin.

```bash
git remote remove origin
```

Removes that remote reference.

## 7. What is Branching?

A branch allows developers to work on features or bug fixes separately without directly changing the main development branch.

**Common branches:**

- `main` – Main stable branch.
- `develop` – Integration branch, if the team uses one.
- `feature/login` – New feature development.
- `bugfix/payment-error` – Bug fixing.

**Branch commands:**

```bash
git branch
```

Lists local branches.

```bash
git branch feature/login
```

Creates a branch.

```bash
git switch feature/login
```

Switches to a branch.

```bash
git switch -c feature/profile
```

Creates and switches to a new branch.

```bash
git branch -d feature/login
```

Deletes a merged local branch.

## 8. What is Merging?

Merging combines changes from one branch into another.

**Example:**

```bash
git switch main

git merge feature/login
```

This merges `feature/login` into `main`.

**Merge conflict:**

A merge conflict occurs when Git cannot automatically combine changes, for example, when two branches modify the same lines.

**How to resolve it:**

1. Run `git status` to identify conflicted files.
2. Open the affected files.
3. Review both versions.
4. Keep or combine the correct code.
5. Remove conflict markers.
6. Stage the resolved files using `git add`.
7. Complete the merge commit if Git requires it.

## 9. What is Pull Request (PR)?

A Pull Request is a GitHub feature used to propose changes from one branch into another.

**Typical PR workflow:**

1. Create a feature branch.
2. Write code and commit changes.
3. Push the branch to GitHub.
4. Create a Pull Request.
5. Team members review the code.
6. Make requested changes if needed.
7. Merge the Pull Request.

**Why use Pull Requests?**

- Code review.
- Team collaboration.
- Find bugs before merging.
- Maintain code quality.

## 10. What is Forking?

Forking creates your own copy of another user's repository under your GitHub account.

It is commonly used in open-source contributions.

**Difference:**

- **Clone:** Downloads a repository to your local machine.
- **Fork:** Creates a copy under your GitHub account.

## 11. Git Stash

`git stash` temporarily saves uncommitted changes so you can work on something else without committing those changes.

```bash
git stash
```

Saves tracked working changes.

```bash
git stash list
```

Shows saved stashes.

```bash
git stash apply
```

Restores the latest stash but keeps it in the stash list.

```bash
git stash pop
```

Restores the latest stash and removes it from the stash list if successful.

**Example:** You are working on a login feature, but suddenly need to fix a critical bug on another branch. You can stash your unfinished changes, switch branches, fix the bug, and return to your work.

## 12. Git Reset vs Git Revert

Both can undo changes, but they work differently.

### Git Reset

Moves the current branch to an earlier commit and can change the staging area or working directory.

```bash
git reset --soft HEAD~1
```

Removes the latest commit but keeps its changes staged.

```bash
git reset --mixed HEAD~1
```

Removes the latest commit and keeps its changes unstaged. This is the default reset mode.

```bash
git reset --hard HEAD~1
```

Removes the latest commit and discards associated tracked changes. Be careful: this can cause data loss.

### Git Revert

Creates a new commit that reverses the changes from an earlier commit.

```bash
git revert <commit-id>
```

### Difference

| Reset | Revert |
|---|---|
| Moves branch history | Creates a new reversing commit |
| Can discard local changes | Preserves existing history |
| Use carefully on shared branches | Safer for shared branches |

## 13. Git Cherry-Pick

Cherry-pick applies the changes from a specific commit onto your current branch.

```bash
git cherry-pick <commit-id>
```

**Example:** You need one bug fix from another branch without merging the entire branch.

## 14. What is .gitignore?

`.gitignore` specifies files and folders Git should ignore when tracking untracked files.

**Common Flutter examples:**

```text
.dart_tool/
.flutter-plugins
.flutter-plugins-dependencies
build/
.idea/
*.iml
.env
```

**Why use it?**

- Avoid committing generated files.
- Keep unnecessary files out of the repository.
- Prevent accidental commits of local configuration or secrets.

**Important:** `.gitignore` does not automatically stop tracking files that Git already tracks.

Never commit API secrets, private keys, or passwords.

## 15. Common Git Commands — Quick Revision

| Command | Purpose |
|---|---|
| `git init` | Initialize repository |
| `git clone` | Clone repository |
| `git status` | Check changes |
| `git add .` | Stage changes |
| `git commit` | Save commit |
| `git push` | Upload commits |
| `git pull` | Fetch and integrate changes |
| `git fetch` | Download remote changes |
| `git branch` | List branches |
| `git switch` | Switch branch |
| `git merge` | Merge branches |
| `git stash` | Temporarily save changes |
| `git log` | View commit history |
| `git diff` | Compare changes |
| `git revert` | Reverse a commit |
| `git cherry-pick` | Apply a specific commit |

## 16. Real-World Team Workflow

Example: You are working as a Flutter developer in a team.

**1. Get the latest code:**

```bash
git pull origin main
```

**2. Create your feature branch:**

```bash
git switch -c feature/login
```

**3. Develop the login functionality.**

**4. Check modified files:**

```bash
git status
```

**5. Stage and commit:**

```bash
git add .
git commit -m "Implemented login screen"
```

**6. Push your branch:**

```bash
git push -u origin feature/login
```

**7. Create a Pull Request on GitHub.**

**8. Team reviews the code.**

**9. After approval, merge the PR into the target branch.**

**10. Update your local main branch before starting the next task.**

## 17. Important GitHub Features

- **Repository:** Stores project source code.
- **Pull Requests:** Propose and review code changes.
- **Issues:** Track bugs and tasks.
- **Actions:** Automate workflows such as testing and builds.
- **Projects:** Organize tasks and development work.
- **Releases:** Publish versioned software releases.
- **README.md:** Explains the project, setup, and usage.

## 18. Important Interview Questions

**Q1. What is Git?**

Git is a distributed version control system used to track source code changes and manage project history.

**Q2. What is GitHub?**

GitHub is an online platform used to host Git repositories and collaborate with developers.

**Q3. What is the difference between Git Pull and Git Fetch?**

Fetch downloads remote changes without integrating them. Pull fetches and integrates them into the current branch.

**Q4. What is a Git branch?**

A branch is a separate line of development used to work on features or bug fixes independently.

**Q5. What is a merge conflict?**

It happens when Git cannot automatically combine changes from different branches. We manually resolve the conflicting code.

**Q6. What is a Pull Request?**

A Pull Request proposes changes from one branch into another and allows team members to review them before merging.

**Q7. What is Git Stash?**

It temporarily saves uncommitted changes so we can switch branches or work on another task.

**Q8. What is the difference between Git Reset and Git Revert?**

Reset moves the branch to an earlier commit. Revert creates a new commit that reverses an earlier commit.

**Q9. What is .gitignore?**

It specifies files and folders that Git should ignore when tracking untracked files.

**Q10. What is Cherry-Pick?**

It applies changes from a specific commit to the current branch.

**Q11. What is Fork vs Clone?**

Fork creates a copy of a repository under your GitHub account. Clone downloads a repository to your local machine.

**Q12. How do you work with Git in a team?**

I pull the latest code, create a feature branch, implement the changes, commit them, push the branch, and create a Pull Request for review.

## 19. What You Must Be Confident About as a 3-Year Flutter Developer

**Must know well:**

- Git vs GitHub.
- Clone, pull, push, add, commit.
- Branch creation and switching.
- Merge and merge conflict resolution.
- Pull Request workflow.
- Git Stash.
- Reset vs Revert.
- .gitignore.
- Team collaboration workflow.

**Understand at a basic level:**

- Fork.
- Cherry-pick.
- GitHub Actions.
- Tags and releases.
- Rebase.

You don't need to memorize every Git command. Understand the workflow and know how to use the commands when required.
