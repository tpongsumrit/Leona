import adapter from '@sveltejs/adapter-vercel';
import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';

export default defineConfig({ plugins: [sveltekit({ adapter: adapter() })] });
