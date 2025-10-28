# VulnScan — Automated Web Vulnerability Scanner

## Overview
VulnScan is a command-line interface (CLI) tool designed to automate the process of scanning web applications for vulnerabilities. It integrates with the OWASP ZAP API to provide both lightweight and deep scanning capabilities, ensuring comprehensive security assessments.

## Features
- **Lightweight Scanning**: Quickly checks for common security misconfigurations, such as:
  - Misconfigured security headers (CSP, XFO, HSTS, etc.)
  - Exposed files (e.g., `robots.txt`, `.env`, backups)
  - Outdated software banners

- **Deep Scanning**: Utilizes the OWASP ZAP API to perform in-depth scans, including:
  - Spidering the target application
  - Active scanning for vulnerabilities like SQL Injection (SQLi), Cross-Site Scripting (XSS), and Cross-Site Request Forgery (CSRF)
  - Fetching and normalizing alerts with risk and remediation information

- **Unified Reporting**: Combines findings from both lightweight checks and deep scans into a single report, providing:
  - JSON and CLI-readable output
  - Severity mapping and remediation suggestions

## Getting Started

### Prerequisites
- Docker and Docker Compose installed on your machine.
- Node.js (version 14 or higher) and npm installed.

### Installation
1. Clone the repository:
  ```bash
  git clone <your-repo-url>.git
  cd vulnscan
  ```

2. Install dependencies (npm workspaces):
  ```bash
  npm install
  ```

### Running the Application
1. Start the Docker containers (backend + ZAP):
  ```bash
  docker compose up --build
  ```

2. Run the CLI tool to perform scans:
   - For lightweight checks:
     ```bash
     npx vulnscan scan <url> --light
     ```
   - For deep scans:
     ```bash
     npx vulnscan scan <url> --deep
     ```

### Example Usage
To scan a target URL with lightweight checks:
```
vulnscan scan http://example.com --light
```

To perform a deep scan using OWASP ZAP:
```
vulnscan scan http://example.com --deep
```

### Reporting
The results of the scans will be printed in the console and saved to `report.json` in the current directory.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## Ethical Considerations
This tool is intended for authorized security testing only. Ensure you have permission to scan any target before proceeding.

By using the deep scan, you confirm you have explicit authorization to test the specified target.