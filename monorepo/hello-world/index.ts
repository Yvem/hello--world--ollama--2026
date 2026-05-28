import ollama from 'ollama'

const response = await ollama.chat({
	model: 'qwen3.5:4b-mlx',
	messages: [{ role: 'user', content: 'Why is the sky blue?' }],
})
console.log(response.message.content)
