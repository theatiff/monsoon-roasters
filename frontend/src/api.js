export async function api(url, body) {
  let res;
  try {
    res = await fetch(url, body && {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error('Cannot reach the server. Try again.');
  }
  const data = await res.json().catch(() => ({ error: 'Cannot reach the server. Try again.' }));
  if (!res.ok) throw new Error(data.error);
  return data;
}
