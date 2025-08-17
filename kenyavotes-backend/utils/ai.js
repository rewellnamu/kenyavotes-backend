// Replace with real AI provider integration later
export async function generateSummary(text) {
  return text && text.length > 280 ? text.slice(0, 277) + '...' : (text || '');
}
