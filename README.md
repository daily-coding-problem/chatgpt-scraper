<h1>
  <img src="brand/logo.svg" width="44" height="44" align="absmiddle" alt=""> ChatGPT Scraper
</h1>

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="brand/banner.png">
    <img src="brand/banner.gif" width="800" alt="ChatGPT Scraper, Selenium automation for ChatGPT: the command's own help, showing its options for your prompts, temporary chat and sign-in.">
  </picture>
</p>

<p>
  <a href="main.py"><img src="https://img.shields.io/badge/Python-code-FFCDB8?style=flat-square&labelColor=17121F&logo=python&logoColor=FFCDB8" alt="Written in Python"></a>
  <a href="pyproject.toml"><img src="https://img.shields.io/badge/Selenium-browser-FFCDB8?style=flat-square&labelColor=17121F&logo=selenium&logoColor=FFCDB8" alt="Drives the browser with Selenium"></a>
  <a href="Dockerfile"><img src="https://img.shields.io/badge/Docker-image-FFCDB8?style=flat-square&labelColor=17121F&logo=docker&logoColor=FFCDB8" alt="Has a Docker image"></a>
  <a href=".pre-commit-config.yaml"><img src="https://img.shields.io/badge/Black-pre--commit-FFCDB8?style=flat-square&labelColor=17121F" alt="Black is set up in pre-commit"></a>
  <a href=".flox/env/manifest.toml"><img src="https://img.shields.io/badge/Flox-dev%20env-FFCDB8?style=flat-square&labelColor=17121F" alt="Developed and checked with Flox"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/PolyForm%20Shield%201.0.0-license-FFCDB8?style=flat-square&labelColor=17121F" alt="PolyForm Shield 1.0.0 license"></a>
</p>

A Selenium-based ChatGPT interaction automation tool. This script initializes a browser session, interacts with ChatGPT using predefined prompts, and facilitates automated conversations with ChatGPT. Ideal for fetching responses and conducting tests or demonstrations.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
  - [Environment Variables](#environment-variables)
  - [Configuring TEST_ACCOUNTS](#configuring-test_accounts)
  - [Target a Specific ChatGPT Account](#target-a-specific-chatgpt-account)
  - [Use Temporary Chat Mode](#use-temporary-chat-mode)
  - [Configure Headless Mode](#configure-headless-mode)
  - [Configure Log Level](#configure-log-level)
- [Usage](#usage)
- [Test](#test)
- [License](#license)

## Features

- Uses Selenium to scrape ChatGPT conversations.
- Supports automated interactions with ChatGPT.
- Facilitates fetching responses for predefined prompts.
- Supports multiple login methods for ChatGPT (Basic and Google).
- Supports 2FA for secure login methods.
- Utilizes Docker for easy setup and environment management.
- Supports temporary chat mode for ChatGPT.
- Provides mechanisms to copy ChatGPT responses in Markdown or Plain Text format.

## Prerequisites

Before you begin, ensure you have met the following requirements:

- Docker and Docker Compose installed on your machine.
- Python 3.12 or higher.

## Installation

**Clone the Repository**

```sh
git clone --recurse-submodules https://github.com/daily-coding-problem/chatgpt-scraper.git
cd chatgpt-scraper
```

**Setup Python Environment**

Use the following commands to set up the Python environment if you do not want to use Docker:

```sh
python -m venv .venv
source .venv/bin/activate
pip install poetry
poetry install --no-root
```

**Setup Docker**

If you would like to use Docker, ensure Docker and Docker Compose are installed on your machine. If not, follow the installation guides for [Docker](https://docs.docker.com/get-docker/) and [Docker Compose](https://docs.docker.com/compose/install/).

**Build Docker Images**

```sh
docker compose build
```

## Configuration

### Environment Variables

Create a .env file in the project root containing the content from [.env.example](/.env.example). Modify the values as needed.

#### Configuring `TEST_ACCOUNTS`

The `TEST_ACCOUNTS` environment variable is used to securely store and pass credentials for test accounts to the ChatGPT scraper. These credentials need to be formatted as a base64-encoded JSON structure.

You can use the [Accounts Serializer](https://github.com/daily-coding-problem/accounts-serializer) tool to generate this JSON structure and encode it.

**Steps to Configure `TEST_ACCOUNTS`:**

1. **Clone the Accounts Serializer Repository**

   ```sh
   git clone https://github.com/daily-coding-problem/accounts-serializer.git
   cd accounts-serializer
   ```

2. **Install Dependencies**

   Ensure you have Python 3.11 or higher and Poetry installed. Then run:

   ```sh
   poetry install
   ```

3. **Generate the JSON Structure**

   Run the `accounts_serializer.py` script with your account details. Repeat `--secrets` once for each email, in the same order as `--emails`:

   ```sh
   poetry run python accounts_serializer.py \
       --emails test@company.com user@anothercompany.com \
       --passwords password123 userpassword456 \
       --providers basic google \
       --secrets google:google-secret-abc chatgpt:chatgpt-secret-xyz \
       --secrets github:github-secret-123 aws:aws-secret-789
   ```

   This command will output a JSON structure like the following:

   ```json
   {
       "test@company.com": {
           "provider": "basic",
           "password": "password123",
           "secret": {
               "google": "google-secret-abc",
               "chatgpt": "chatgpt-secret-xyz"
           }
       },
       "user@anothercompany.com": {
           "provider": "google",
           "password": "userpassword456",
           "secret": {
               "github": "github-secret-123",
               "aws": "aws-secret-789"
           }
       }
   }
   ```

4. **Base64 Encode the JSON Structure**

   Use a tool or script to base64 encode the JSON structure:

   ```sh
   echo -n '{"test@company.com": {"provider": "basic", "password": "password123", "secret": {"google": "google-secret-abc", "chatgpt": "chatgpt-secret-xyz"}}, "user@anothercompany.com": {"provider": "google", "password": "userpassword456", "secret": {"github": "github-secret-123", "aws": "aws-secret-789"}}}' | base64
   ```

5. **Set the `TEST_ACCOUNTS` Environment Variable**

   Copy the base64-encoded string and set it as the value of the `TEST_ACCOUNTS` environment variable in your `.env` file or directly in your shell environment.

   ```sh
   export TEST_ACCOUNTS="base64_encoded_json_structure"
   ```

   Now, `TEST_ACCOUNTS` is configured and ready to be used by the ChatGPT scraper.

#### Target a Specific ChatGPT Account

   If you want to target a specific account, you can set the `CHATGPT_ACCOUNT` environment variable with the email of the account you want to use.

   ```sh
   export CHATGPT_ACCOUNT="some-email@company.com"
   ```

   The email should be one of the emails in the `TEST_ACCOUNTS` JSON structure.

#### Use Temporary Chat Mode

   If you want to use the _Temporary Chat_ mode, set the `TEMPORARY_CHAT` environment variable to `true`.

   ```sh
   export TEMPORARY_CHAT="true"
   ```

   If set to `true`, this will toggle the _temporary chat_ mode in ChatGPT's interface and not store any chat history.

#### Configure Headless Mode

You can set the `CHATGPT_HEADLESS` environment variable to `true` to run the scraper in headless mode.

   ```sh
   export CHATGPT_HEADLESS="true"
   ```

If set to `true`, the scraper will run in headless mode, which means the browser will not be visible during the scraping process.

#### Set System Prompt

You can set the `SYSTEM_PROMPT` environment variable to a custom system prompt that will be used in the conversation with ChatGPT.

   ```sh
   export CHATGPT_SYSTEM_PROMPT="Hello, I am a system prompt."
   ```

#### Set User Prompts

You can set the `USER_PROMPTS` environment variable to a list of user prompts that will be used in the conversation with ChatGPT.

   ```sh
   export CHATGPT_USER_PROMPTS="How are you doing today?" "What is your favorite color?"
   ```

If you do not set the `USER_PROMPTS` environment variable or do not pass `--user-prompts` with a valid value, the scraper will complain and exit.

#### Configure Log Level

   You can set the log level for the scraper by setting the `LOG_LEVEL` environment variable. The default log level is `INFO`.

   ```sh
   export LOG_LEVEL="DEBUG"
   ```

   The available log levels are `DEBUG`, `INFO`, `WARNING`, `ERROR`, and `CRITICAL`.

## Usage

Run the scraper with the specified plans:

```sh
docker compose run chatgpt-scraper
```

Or without Docker:

```sh
poetry run python main.py
```

## Test

There are no unit tests. The local Bellows check installs the project and runs `main.py --help`. It does not run the scraper, which needs a ChatGPT account, so it proves only that the project installs and starts.

Commit your changes first: Bellows checks only committed changes, so uncommitted edits are not tested.

Run it from the repository root with [Bellows](https://github.com/cinderwood-labs/bellows) and Flox installed:

```sh
bellows verify --repository daily-coding-problem/chatgpt-scraper --base origin/main --profile local --submodules recursive
```

The profile is defined in [.bellows.yml](.bellows.yml), and its tools come from the Flox environment in [.flox](.flox).

## License

This project is licensed under the [PolyForm Shield License 1.0.0](https://polyformproject.org/licenses/shield/1.0.0/) -- see [LICENSE](LICENSE) for details.
