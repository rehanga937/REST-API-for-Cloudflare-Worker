# How to Create a REST API on a Cloudflare Worker

## Cloudflare Basic Setup
1. Create a Cloudflare account (free tier will do).
2. Go to `Workers & Pages` (you can search for it, or go to Build > Compute > Workers & Pages)
3. Here you can use the `+Add` button to create a worker, or we will create it via CLI later.

## Project Starting Setup
1. Have npm installed.
2. Run this command. A CLI wizard will ask you some questions and setup your project.
    - I went with the Hello world preset, agreed to use typescript, and asked it to not deploy (we can deploy it later).
    ```bash
    npm create cloudflare
    ```
3. Now we can connect our cloudflare account and the wrangler CLI by logging in:
    ```bash
    wrangler login
    wrangler whoami
    wrangler logout # if needed
    ```

## Going thru the project directory structure
- `wrangler.jsonc` will have the name of the project (and by extension, the name of the cloudflare worker), and the main entrypoint (main variable).
    - By default it will be `src/index.ts`.
- `src/index.ts` will have a basic hello world endpoint.

## How to code, test and deploy
> [!WARNING]
> If for some reason you can't use wrangler, maybe install it globally? `npm install -g wrangler`
- If you want to use hono:
    ```bash
    npm install hono
    ```
    

- To deploy the code (and auto create a worker with ur project name):
    ```bash
    wrangler deploy
    ```
    
- You can adjust the code in `src/index.ts`, that is your endpoint.
- I have included
    - `src/index.ts` to use things like environmental variables, etc.
    - and a Hono app (lightweight framework instead of the raw stuff in index.ts) `src/hono.ts` (set to the main entrypoint in this project), with environmental variables and async api calls
- For local development, use `.dev.vars` at root as a .env file.
- To keep environmental variables in cloudflare, go to your worker in the web portal -> settings -> Variables and Secrets
    - Or you can use the CLI wizard
        ```bash
        wrangler secret put <KEY_NAME>
        ```
- To have a local development server:
    ```bash
    wrangler dev # or use the command below
    npm run dev # but i'm not sure if the env variables will be read correctly
    ```

## Resources
- [Cloudflare Workers 101 by Cloudflare - might be slightly outdated](https://www.youtube.com/watch?v=H7Qe96fqg1M&t=221s)
- [Hono.dev](https://hono.dev/docs/)
        
    