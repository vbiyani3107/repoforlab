# RepoForLab — ServiceNow Fluent app

A small starter application using the [ServiceNow SDK](https://github.com/ServiceNow/sdk-examples). It defines a custom table and a sample record in Fluent TypeScript.

## Requirements

- Node.js 20 or newer
- pnpm 10 or newer
- Access to a ServiceNow instance and credentials configured for the ServiceNow SDK before deploying

## Setup

```sh
pnpm install
pnpm build
```

To deploy/install the app to your configured ServiceNow instance:

```sh
pnpm deploy
```

The app scope is configured in `now.config.json`. Update it to the application scope assigned for your ServiceNow environment before deploying if needed. The Fluent definitions are under `src/fluent/`.

> This repository contains the app source and SDK configuration; it does not include instance credentials. Never commit credentials or secrets.
