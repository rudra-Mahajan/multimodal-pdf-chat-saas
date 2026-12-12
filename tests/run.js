const assert = require("assert");
const { indexDocumentPages, queryPagesWithCitations } = require("../src/pdfIndexer");

const pages = indexDocumentPages("q4_report.pdf", [
  "Executive summary covering platform growth and customer onboarding.",
  "| Quarter | Revenue |\n| Q4 | $1.2M |",
]);

const ans = queryPagesWithCitations(pages, "What was Q4 revenue in the table?");
assert.strictEqual(ans.results[0].page, 2);
assert.strictEqual(ans.citations[0], "[q4_report.pdf#p2]");
console.log("multimodal-pdf-chat-saas tests passed!");
