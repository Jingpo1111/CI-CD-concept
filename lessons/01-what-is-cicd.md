# 01. What is CI/CD?

[Home](../README.md) | [Next: Core concepts →](02-core-concepts.md)

## The problem

A team of 4 students builds a web app. Each one codes alone for 3 weeks.
The night before the deadline they join the code:

- The code conflicts.
- "It works on my machine!" but not on the others.
- Nobody knows which change broke the login.
- Someone copies files to the server by hand and forgets one.

CI/CD solves this: **join small changes often, and let a machine check and ship them.**

## CI: Continuous Integration

Everyone merges small changes into the main branch **often** (at least daily).
Every change is **automatically** built and tested.

> CI answers: **"Is the code still working?"**

## CD: two meanings

| Name | What happens after tests pass | Who releases to users? |
|------|-------------------------------|------------------------|
| Continuous **Delivery** | The app is packaged and **ready** to release | A human clicks "approve" |
| Continuous **Deployment** | The app is released **automatically** | Nobody, the pipeline does it |

```
Code → Build → Test → Package → [ Approve? ] → Production
                                  Delivery: yes, a human decides
                                  Deployment: no approval step
```

## Real-life example: a restaurant

| Restaurant | CI/CD |
|------------|-------|
| Chef cooks a dish | Developer writes code |
| Taste it before serving | Automated tests |
| Put it on a plate | Build / package |
| Waiter waits for "ready to serve?" | Continuous Delivery |
| Conveyor belt takes it to the table | Continuous Deployment |

## Without and with CI/CD

| Without | With |
|---------|------|
| Test by clicking, sometimes | Tests run on every change |
| Deploy by hand with many commands | Deploy with one `git push` |
| Bugs found weeks later | Bugs found in minutes |
| Release is scary | Release is normal |

## Popular tools

| Tool | Config file | Note |
|------|-------------|------|
| GitHub Actions | `.github/workflows/*.yml` | Built into GitHub. **Main tool of this course** |
| GitLab CI/CD | `.gitlab-ci.yml` | Built into GitLab |
| Jenkins | `Jenkinsfile` | You host it yourself |
| CircleCI, Azure Pipelines | their own files | Same ideas |

The **ideas are the same** in all tools. Learn one well, and the others are easy.

## Practice

Think about your last school project. Write down every manual step you did to run and share it.
Each step is something a pipeline can do for you.

## Quiz

1. What does CI check?
2. What is the difference between Delivery and Deployment?

<details><summary>Show answers</summary>

1. That each new change still builds and passes tests when joined with the main code.
2. Delivery needs a human to approve the release. Deployment releases automatically.

</details>

[Home](../README.md) | [Next: Core concepts →](02-core-concepts.md)
