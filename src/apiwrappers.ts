import { APIRequestContext } from '@playwright/test';

// Create wrapper functions for API CRUD Actions

// create wrapper for playwright request.post
function post(url: string, data: Record<string, unknown>, headers: Record<string, string> = {}) {
    return async (request: APIRequestContext) => {
        const res = await request.post(url, { data, headers });
        return res.json();
    };
}

// create wrapper for playwright request.get
function get(url: string, headers: Record<string, string> = {}) {
    return async (request: APIRequestContext) => {
        const res = await request.get(url, { headers });
        return res.json();
    };
}

// create wrapper for playwright request.put
function put(url: string, data: Record<string, unknown>, headers: Record<string, string> = {}) {
    return async (request: APIRequestContext) => {
        const res = await request.put(url, { data, headers });
        return res.json();
    };
}

// create wrapper for playwright request.delete
function del(url: string, headers: Record<string, string> = {}) {
    return async (request: APIRequestContext) => {
        const res = await request.delete(url, { headers });
        return res.json();
    };
}

export {
    post,
    get,
    put,
    del,
};