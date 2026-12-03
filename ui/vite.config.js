import {defineConfig} from 'vite';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/Lending-Borrowing-Aave-V3/' : '/',
});
