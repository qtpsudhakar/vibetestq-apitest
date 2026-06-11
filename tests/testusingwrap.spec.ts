import {post,get,del,put} from '../src/apiwrappers';
import { test, expect } from '@playwright/test';
import { makeEmployee, getBearerToken } from '../src/helpers';

test('create get sample test', async ({request}) => {

    let res= await get('/api/employees')(request);
    console.log('List status:', res.status);
    console.log('Response data:', res);
});
    