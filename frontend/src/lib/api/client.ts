const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5080";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

export async function apiFetch<T>(
  path: string,
  options: { revalidate?: number } = {}
): Promise<T> {
  const { revalidate = 60 } = options;
  const res = await fetch(`${API_BASE_URL}${path}`, {
    next: { revalidate },
  });

  if (res.status === 404) {
    throw new ApiError(404, `Not found: ${path}`);
  }
  if (!res.ok) {
    throw new ApiError(res.status, `Request to ${path} failed with ${res.status}`);
  }

  return (await res.json()) as T;
}
