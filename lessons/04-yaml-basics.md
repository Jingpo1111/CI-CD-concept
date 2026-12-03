# 04. YAML basics

[← Previous](03-git-for-cicd.md) | [Home](../README.md) | [Next: First workflow →](05-first-workflow.md)

Most pipeline files are written in **YAML**.

## Key and value

```yaml
name: CI          # text
retries: 3        # number
enabled: true     # boolean
# this is a comment
```

You need a **space after the colon**.

## Objects (nesting)

Indentation shows what belongs to what. **Use spaces, never tabs.** Use 2 spaces.

```yaml
job:
  runner: ubuntu
  timeout: 10
```

## Lists

```yaml
branches:
  - main
  - develop

# short form, same meaning
branches: [main, develop]
```

## List of objects (used for steps)

```yaml
steps:
  - name: Install        # "-" starts a new item
    run: npm ci          # same item, aligned with "name"
  - name: Test
    run: npm test
```

## Multi-line text

```yaml
run: |            # "|" keeps new lines: two commands
  npm ci
  npm test

description: >    # ">" joins lines into one sentence
  This is a long
  sentence.
```

## Quotes: when you need them

```yaml
version: 3.10          # WRONG: becomes the number 3.1
version: "3.10"        # correct

message: "Note: this"  # quotes because the text contains ": "
port: "3000:3000"      # quote port mappings
```

## Common mistakes

| Mistake | Fix |
|---------|-----|
| Tab characters | Use spaces |
| `key:value` | `key: value` |
| Wrong indentation | Align items on the same level |
| Version number without quotes | Quote it |

## Check your file

```bash
python3 -c 'import yaml,sys; yaml.safe_load(open(sys.argv[1])); print("OK")' file.yml
```

This needs the PyYAML package. In VS Code, the **YAML** and **GitHub Actions** extensions show errors while you type.

## Practice

Write YAML for: a student with a name, an age, and a list of 3 courses, each with a title and a score.

<details><summary>Show answer</summary>

```yaml
student:
  name: Dara
  age: 22
  courses:
    - title: Networks
      score: 85
    - title: Databases
      score: 90
    - title: DevOps
      score: 95
```

</details>

[← Previous](03-git-for-cicd.md) | [Home](../README.md) | [Next: First workflow →](05-first-workflow.md)
