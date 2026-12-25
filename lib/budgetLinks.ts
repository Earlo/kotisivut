export function encodeBudgetChanges(changes: Record<string, number>): string {
  const bytes = new TextEncoder().encode(JSON.stringify(changes));
  if (typeof bytes.toBase64 === 'function') {
    return bytes.toBase64({ alphabet: 'base64url', omitPadding: true });
  }

  // Keep sharing available in browsers without the Uint8Array Base64 methods.
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('');
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

function decodeBudgetJson(token: string): string {
  // Older links encoded the JSON with encodeURIComponent before btoa, so they start with Base64("%7B").
  if (token.startsWith('JTdC')) return decodeURIComponent(atob(token));

  const bytes =
    typeof Uint8Array.fromBase64 === 'function'
      ? Uint8Array.fromBase64(token, { alphabet: 'base64url' })
      : Uint8Array.from(atob(token.replaceAll('-', '+').replaceAll('_', '/')), (char) => char.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

function isNumberRecord(value: unknown): value is Record<string, number> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((item) => typeof item === 'number' && Number.isFinite(item))
  );
}

export function decodeBudgetChanges(token: string): Record<string, number> {
  const changes: unknown = JSON.parse(decodeBudgetJson(token));
  if (!isNumberRecord(changes)) throw new Error('Budget data must contain only finite numbers');
  return changes;
}
