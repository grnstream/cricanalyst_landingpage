import axios, { type AxiosInstance } from 'axios';

const BASE_URL = import.meta.env.VITE_BASE_URL as string;

const axiosClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// No auth interceptors here, unlike the app frontend's client: every endpoint
// the marketing site calls is public, so there is no token to attach and no
// 401-refresh path to run. Keep it that way — if this site ever needs an
// authenticated call, that belongs behind a separate client rather than
// bolting token handling onto the public one.

// ─── HTTP helpers ─────────────────────────────────────────────────────────────
type RequestParams = {
  path: string;
  reqBody?: object | FormData;
  params?: object;
  header?: Record<string, string>;
  // Lets TanStack Query abort a request whose result is no longer wanted.
  // Callers that omit it are unaffected — axios treats undefined as no signal.
  signal?: AbortSignal;
};

export const get = async ({
  path,
  params = {},
  header = {},
  signal,
}: RequestParams) => {
  const response = await axiosClient.get(path, {
    params: { ...params },
    headers: { ...header },
    signal,
  });
  return response.data;
};

export const post = async ({ path, reqBody, header = {} }: RequestParams) => {
  const response = await axiosClient.post(path, reqBody, {
    // When sending FormData, remove Content-Type so axios sets it automatically with the correct multipart boundary.
    headers: {
      'Content-Type':
        reqBody instanceof FormData ? undefined : 'application/json',
      ...header,
    },
  });
  return response.data;
};

export default axiosClient;
