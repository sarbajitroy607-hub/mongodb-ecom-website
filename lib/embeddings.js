const EMBEDDING_DIMENSIONS = 1536;

export function createEmbedding(text) {
  if (!text || typeof text !== "string") {
    return Array.from({ length: EMBEDDING_DIMENSIONS }, () => 0);
  }

  const normalizedText = text.toLowerCase().trim();
  const hash = Array.from(normalizedText).reduce((acc, char) => {
    return ((acc << 5) - acc) + char.charCodeAt(0);
  }, 0);

  return Array.from({ length: EMBEDDING_DIMENSIONS }, (_, i) => {
    const value = Math.sin((hash + i + 1) / EMBEDDING_DIMENSIONS) * 100;
    return Number((value / 100).toFixed(6));
  });
}

export function normalizeEmbedding(embedding) {
  if (!Array.isArray(embedding)) {
    return Array.from({ length: EMBEDDING_DIMENSIONS }, () => 0);
  }

  const normalized = embedding
    .slice(0, EMBEDDING_DIMENSIONS)
    .map((value) => Number(value));

  if (normalized.length === EMBEDDING_DIMENSIONS) {
    return normalized;
  }

  return normalized.concat(
    Array.from({ length: EMBEDDING_DIMENSIONS - normalized.length }, () => 0)
  );
}

export function cosineSimilarity(a, b) {
  const left = normalizeEmbedding(a);
  const right = normalizeEmbedding(b);

  if (left.length !== right.length) {
    return 0;
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < left.length; i += 1) {
    dotProduct += left[i] * right[i];
    normA += left[i] * left[i];
    normB += right[i] * right[i];
  }

  if (normA === 0 || normB === 0) {
    return 0;
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}
