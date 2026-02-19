import { Hono } from 'hono'
export interface Env {
	// declare the variables so that typescript will not show red squigglies
	TEST_SECRET_1: string;
	TEST_SECRET_2: string;
}
// const app = new Hono()
const app = new Hono<{ Bindings: Env }>()

app.get('/', (c) => c.text('Hono!'))

app.get('/greet', (c) => {
    const name = c.req.query("name")
    return c.text(`Greetings from Hono ${name}! TEST_SECRET_1: ${c.env.TEST_SECRET_1}`)
})

app.get('/dog-facts', async (c) => {
    const response = await fetch("https://dogapi.dog/api/v2/facts", {
        method: 'GET'
    })
    const data = await response.json()
    return c.json(data)
})

export default app