import { API_BASE_URL } from '../config'

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.status = status
  }
}

export type QueryParams = Record<string, string | number | undefined>

function buildUrl(path: string, params?: QueryParams): string {
  const url = new URL(`${API_BASE_URL}${path}`)
  if (params) {
    for (const key of Object.keys(params)) {
      const value = params[key]
      if (value !== undefined && value !== '') {
        url.searchParams.set(key, String(value))
      }
    }
  }
  return url.toString()
}

async function send<T>(url: string, init: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(url, init)
  } catch {
    throw new ApiError('Немає зʼєднання із сервером', 0)
  }
  if (!response.ok) {
    if (response.status === 404) {
      throw new ApiError('Нічого не знайдено', 404)
    }
    throw new ApiError(`Помилка сервера: ${response.status}`, response.status)
  }
  return (await response.json()) as T
}

export const http = {
  get<T>(path: string, params?: QueryParams): Promise<T> {
    return send<T>(buildUrl(path, params), { method: 'GET' })
  },
  post<T>(path: string, body: unknown): Promise<T> {
    return send<T>(buildUrl(path), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
  }
}
