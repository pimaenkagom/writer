import { multilingualTexts } from '$lib/states/multilingual-text.svelte';
import { getCollectionForNodeType } from '$lib/states/nodes.svelte';
import { pendingNodes, pendingTexts } from '$lib/utilities/initializer/registry';

// Load every seed file for its side effects (registering texts and nodes).
import.meta.glob(['./**/*.ts', '!./initializer.ts', '!./constructors.ts', '!./registry.ts'], {
	eager: true
});

export async function initializeLibrary() {
	for (const text of pendingTexts) {
		await multilingualTexts.createOrReplace(text);
	}

	for (const node of pendingNodes) {
		await getCollectionForNodeType(node.type).createOrReplace(node);
	}
}
