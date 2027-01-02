const express = require('express');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand, ScanCommand } = require('@aws-sdk/lib-dynamodb');

const app = express();
app.use(express.json());
const tasks = [];
const db = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TABLE = process.env.TABLE_NAME;

app.get('/', (q, r) => r.send('Task Tracker'));
app.get('/health', (q, r) => r.json({ status: 'ok' }));
app.get('/version', (q, r) => r.json({ v: process.env.APP_VERSION || 'local' }));

app.get('/tasks', async (q, r) => {
  if (!TABLE) return r.json(tasks);
  const out = await db.send(new ScanCommand({ TableName: TABLE }));
  r.json(out.Items);
});

app.post('/tasks', async (q, r) => {
  const item = { id: crypto.randomUUID(), title: String((q.body || {}).title || '') };
  if (TABLE) await db.send(new PutCommand({ TableName: TABLE, Item: item }));
  else tasks.push(item);
  r.status(201).json(item);
});

if (require.main === module) app.listen(3000);
module.exports = app;