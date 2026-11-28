properties([
    copyArtifactPermission('SQE_Finals_CD,SQE_Finals_Failure_Demo_CD')
])

pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    tools {
        nodejs 'NodeJS-24'
    }

    stages {
        stage('Checkout') {
            steps {
                deleteDir()
                checkout scm
            }
        }

        stage('Install and Test') {
            steps {
                sh 'node --version'
                sh 'npm ci'
                sh 'npm test'
            }
        }

        stage('Coverage') {
            steps {
                sh 'npm run coverage'
            }
        }

        stage('Dependency Audit') {
            steps {
                sh 'npm audit --audit-level=high || true'
            }
        }

        stage('SonarQube Analysis') {
            when {
                anyOf {
                    branch 'main'
                    branch 'feature/sonar-failure-demo'
                }
            }

            steps {
                script {
                    def scannerHome = tool 'SonarScanner'

                    if (env.BRANCH_NAME == 'feature/sonar-failure-demo') {
                        withSonarQubeEnv(
                            installationName: 'Stixii-SQ-Final',
                            credentialsId: 'sqe-finals-failure-demo-token'
                        ) {
                            sh """
                                "${scannerHome}/bin/sonar-scanner" \
                                    -Dsonar.projectKey=SQE-Finals---Failure-Demo \
                                    -Dsonar.projectName="SQE Finals - Failure Demo"
                            """
                        }
                    } else {
                        withSonarQubeEnv('Stixii-SQ-Final') {
                            sh """
                                "${scannerHome}/bin/sonar-scanner" \
                                    -Dsonar.projectKey=SQE-Finals \
                                    -Dsonar.projectName=SQE-Finals
                            """
                        }
                    }
                }
            }
        }

        stage('Quality Gate') {
            when {
                anyOf {
                    branch 'main'
                    branch 'feature/sonar-failure-demo'
                }
            }

            steps {
                timeout(time: 10, unit: 'MINUTES') {
                    script {
                        def gate = waitForQualityGate()

                        if (gate.status != 'OK') {
                            error "Quality gate failed: ${gate.status}"
                        }
                    }
                }
            }
        }

        stage('Build') {
            when {
                anyOf {
                    branch 'main'
                    branch 'develop'
                    branch 'feature/sonar-failure-demo'
                }
            }

            steps {
                sh 'npm run build'
            }
        }

        stage('Archive Artifact') {
            when {
                anyOf {
                    branch 'main'
                    branch 'feature/sonar-failure-demo'
                }
            }

            steps {
                sh 'tar -czf "react-app-${BUILD_NUMBER}.tar.gz" dist Dockerfile'

                archiveArtifacts(
                    artifacts: "react-app-${env.BUILD_NUMBER}.tar.gz",
                    fingerprint: true
                )
            }
        }
    }

    post {
        success {
            echo "Pipeline succeeded for ${env.BRANCH_NAME}."
        }

        failure {
            echo "Pipeline failed for ${env.BRANCH_NAME}. Inspect the failed stage."
        }
    }
}