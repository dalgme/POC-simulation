import { importLocalInsights } from '../lib/data/local-insight-pipeline.js';
import { store } from '../lib/orientation/store.js';

const records = importLocalInsights('data/local-insights.sample.json', store);
console.log(`Imported local insights: ${records.length}`);
