import { test } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

test.todo('Write tests for 100% statement coverage for the /rle/encode and /rle/decode routes');
