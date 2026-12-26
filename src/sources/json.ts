const REQUEST_TIMEOUT_MS = 30_000;

export const fetchJson = async (url: URL, init: RequestInit = {}): Promise<unknown> =>
{
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });

  if (!response.ok)
  {
    throw new Error(`${url.origin}${url.pathname} answered with the status ${response.status}.`);
  }

  return response.json();
};

export const readField = (value: unknown, key: string): unknown =>
{
  if (typeof value !== 'object' || value === null || !Object.hasOwn(value, key))
  {
    throw new Error(`The answer holds no field "${key}".`);
  }

  return Reflect.get(value, key);
};

export const readText = (value: unknown, key: string): string =>
{
  const field = readField(value, key);

  if (typeof field !== 'string')
  {
    throw new Error(`The field "${key}" is no text.`);
  }

  return field;
};

export const readNumber = (value: unknown, key: string): number =>
{
  const field = readField(value, key);

  if (typeof field !== 'number')
  {
    throw new Error(`The field "${key}" is no number.`);
  }

  return field;
};

export const readDate = (value: unknown, key: string): Date =>
{
  const date = new Date(readText(value, key));

  if (Number.isNaN(date.getTime()))
  {
    throw new Error(`The field "${key}" is no date.`);
  }

  return date;
};

export const readList = (value: unknown, key: string): unknown[] =>
{
  const field = readField(value, key);

  if (!Array.isArray(field))
  {
    throw new Error(`The field "${key}" is no list.`);
  }

  return field;
};
