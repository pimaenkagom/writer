import { describe, expect, it, vi } from 'vitest';

vi.mock('$lib/states/multilingual-text.svelte', () => ({ multilingualTexts: {} }));
vi.mock('$lib/states/nodes.svelte', () => ({ getCollectionForNodeType: () => ({}) }));

const seedFiles = import.meta.glob('/src/lib/utilities/initializer/**/*.ts');

describe('initializer', () => {
	it('loading every seed file after the initializer adds no nodes', async () => {
		await import('$lib/utilities/initializer/initializer');
		const { pendingNodes, pendingTexts } = await import('$lib/utilities/initializer/registry');
		const nodeCount = pendingNodes.length;
		const textCount = pendingTexts.length;

		for (const load of Object.values(seedFiles)) await load();

		expect(pendingNodes.length).toBe(nodeCount);
		expect(pendingTexts.length).toBe(textCount);
	});
});
