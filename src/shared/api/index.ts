export interface HttpClientConfig {
    baseUrl: string;
}

export class HttpClient {
    private readonly baseUrl: string;

    constructor(config: HttpClientConfig) {
        this.baseUrl = config.baseUrl.replace(/\/$/, '');
    }

    async get<T>(path: string, init?: RequestInit): Promise<T> {
        const res = await fetch(`${this.baseUrl}${path}`, { ...init, method: 'GET' });
        if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
        return res.json() as Promise<T>;
    }

    async post<T, B = unknown>(path: string, body: B, init?: RequestInit): Promise<T> {
        const res = await fetch(`${this.baseUrl}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
            body: JSON.stringify(body),
            ...init,
        });
        if (!res.ok) throw new Error(`POST ${path} failed: ${res.status}`);
        return res.json() as Promise<T>;
    }

    async put<T, B = unknown>(path: string, body: B, init?: RequestInit): Promise<T> {
        const res = await fetch(`${this.baseUrl}${path}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
            body: JSON.stringify(body),
            ...init,
        });
        if (!res.ok) throw new Error(`PUT ${path} failed: ${res.status}`);
        return res.json() as Promise<T>;
    }

    async delete<T>(path: string, init?: RequestInit): Promise<T> {
        const res = await fetch(`${this.baseUrl}${path}`, { ...init, method: 'DELETE' });
        if (!res.ok) throw new Error(`DELETE ${path} failed: ${res.status}`);
        return res.json() as Promise<T>;
    }
}


