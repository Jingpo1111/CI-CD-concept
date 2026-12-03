# 14. Jenkins

[← Previous](13-gitlab-ci.md) | [Home](../README.md) | [Next: Security →](15-security.md)

Jenkins is a free CI server that **you** install and manage. Many companies still use it.

## Words

| Word | Meaning |
|------|---------|
| Controller | The main Jenkins server |
| Agent | A machine that runs jobs |
| Plugin | An add-on |
| `Jenkinsfile` | The pipeline, stored in your repository |

## Run Jenkins locally with Docker

```bash
docker run -d --name jenkins \
  -p 127.0.0.1:8080:8080 \
  -v jenkins_home:/var/jenkins_home \
  jenkins/jenkins:lts

docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

Open <http://localhost:8080>, paste the password, and install the suggested plugins.

```bash
docker stop jenkins
docker start jenkins
```

> The demo `Jenkinsfile` needs `node`, `npm` and `docker` on the agent.
> The basic image above has none of them. Use an agent that has these tools,
> or follow the official guide: <https://www.jenkins.io/doc/book/installing/docker/>

## Declarative pipeline

```groovy
pipeline {
    agent any                       // run on any free agent

    stages {
        stage('Test') {
            steps {
                sh 'npm ci'         // sh = run a shell command
                sh 'npm test'
            }
        }
        stage('Deploy') {
            when { branch 'main' }  // works in Multibranch Pipeline jobs
            steps { echo 'Deploying' }
        }
    }

    post {                          // after all stages
        success { echo 'OK' }
        failure { echo 'Failed' }
        always  { cleanWs() }       // from the Workspace Cleanup plugin
    }
}
```

The full demo is [`Jenkinsfile`](../examples/demo-app/Jenkinsfile).

## Secrets in Jenkins

Add them in **Manage Jenkins → Credentials**, then:

```groovy
withCredentials([string(credentialsId: 'api-token', variable: 'API_TOKEN')]) {
    sh 'curl -H "Authorization: Bearer $API_TOKEN" https://api.example.com'
}
```

Use **single quotes** in `sh`, so the shell reads the secret and Groovy does not.

## Create the job

1. **New Item** → **Pipeline** (or **Multibranch Pipeline**).
2. Choose **Pipeline script from SCM** → Git → your repository URL.
3. Save, then **Build Now**.

## Which tool should I choose?

| Choose | When |
|--------|------|
| GitHub Actions | Code is on GitHub, you want little maintenance |
| GitLab CI | Code is on GitLab |
| Jenkins | You need full control, or your company already uses it |

[← Previous](13-gitlab-ci.md) | [Home](../README.md) | [Next: Security →](15-security.md)
