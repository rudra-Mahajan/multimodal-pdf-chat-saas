function indexDocumentPages(docId, pages) {
  return pages.map((content, idx) => {
    const hasTable = /\|[^|]+\|/.test(content);
    const tokens = content.toLowerCase().match(/[a-z0-9]+/g) || [];
    return {
      docId,
      page: idx + 1,
      hasTable,
      content,
      tokens: new Set(tokens),
    };
  });
}

function queryPagesWithCitations(indexedPages, query, topK = 2) {
  const qTokens = query.toLowerCase().match(/[a-z0-9]+/g) || [];
  const scored = indexedPages
    .map((p) => {
      const hits = qTokens.filter((t) => p.tokens.has(t)).length;
      const bonus = p.hasTable && /table|revenue|price|metric/i.test(query) ? 1.5 : 0;
      return { docId: p.docId, page: p.page, score: hits + bonus, excerpt: p.content.slice(0, 120) };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);

  return {
    citations: scored.map((s) => `[${s.docId}#p${s.page}]`),
    results: scored,
  };
}

module.exports = { indexDocumentPages, queryPagesWithCitations };
