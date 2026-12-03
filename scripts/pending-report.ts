import { contentStore } from '../src/lib/content';
import { listPendingAssets } from '../src/lib/assets';

const pendingContent = await contentStore.listPending();
const pendingAssets = listPendingAssets();

if (pendingContent.length === 0 && pendingAssets.length === 0) {
  console.log('No pending content or assets.');
  process.exit(0);
}

const grouped = new Map<string, typeof pendingContent>();
for (const entry of pendingContent) {
  const list = grouped.get(entry.page) ?? [];
  list.push(entry);
  grouped.set(entry.page, list);
}

console.log(`Pending content: ${pendingContent.length}`);
for (const [page, entries] of grouped) {
  console.log(`\n[${page}]`);
  for (const entry of entries) {
    const note = entry.note ? ` - ${entry.note}` : '';
    console.log(`  ${entry.key}${note}`);
  }
}

console.log(`\nPending assets: ${pendingAssets.length}`);
for (const asset of pendingAssets) {
  console.log(`  ${asset.key} - ${asset.note ?? asset.alt}`);
}
