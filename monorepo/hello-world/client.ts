import { Ollama } from 'ollama'

const client = new Ollama()

async function main() {
	const response = await client.generate({
		model: 'qwen3.5:4b-mlx',
		prompt: `def add(`,
		suffix: `return c`,
	})
	console.log(response.response)
}

main().catch(console.error)
