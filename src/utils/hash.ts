export const normalizeAnswer = (value: string) =>
  value.trim().toLowerCase().replace(/\s+/g, " ");

export const hashAnswer = async (answer: string, salt: string) => {
  const normalized = normalizeAnswer(answer);
  const data = new TextEncoder().encode(`${salt}:${normalized}`);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};
