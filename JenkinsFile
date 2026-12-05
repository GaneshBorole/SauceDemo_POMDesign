pipeline {
    agent any

    tools {
        // Ensure this matches the NodeJS tool name configured in Jenkins (Step 1 below)
        nodejs 'NodeJS-20'
    }

    stages {
        stage('Checkout Code') {
            steps {
                // Pulls the latest code from your GitHub repository
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                // Clean-installs Node packages from package-lock.json
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                // Installs Chromium (or remove 'chromium' to install all browsers)
                bat 'npx playwright install chromium'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                // Runs your Playwright test suite
                bat 'npx playwright test'
            }
        }
    }

    post {
        always {
            // Archives the Playwright HTML report so you can view it in Jenkins even if tests fail
            publishHTML(target: [
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report'
            ])
        }
    }
}
