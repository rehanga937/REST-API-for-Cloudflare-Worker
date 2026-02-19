/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run "npm run dev" in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run "npm run deploy" to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */
export interface Env {
	// declare the variables so that typescript will not show red squigglies
	TEST_SECRET_1: string;
	TEST_SECRET_2: string;
}

export default {
	async fetch(request, env, ctx) {
	  // You can view your logs in the Observability dashboard
	  console.info({ message: 'Hello World Worker received a request!' });
	  const url = new URL(request.url);
  
	  if (url.pathname === '/greet') {
		if (request.method === 'GET') {
		  const name = url.searchParams.get('name') || 'World';
		  return new Response(`Greetings ${name}! secret:|${env.TEST_SECRET_1}|`, {
			headers: { 'Content-Type': 'text/plain' },
		  });
		} else {
		  return new Response('Method not allowed', { status: 405 });
		}
	  }
  
	  return new Response('404 Not Found', { status: 404 });
	}
  
  } satisfies ExportedHandler<Env>;
  
  