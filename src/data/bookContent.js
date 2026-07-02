/**
 * Generates readable page content for a book.
 * Since we don't have full book texts, we deterministically generate
 * 8–12 pages of placeholder reading content per book, seeded by the
 * book's own description/short/title so it stays consistent across renders.
 *
 * Swap this for real fetched chapter text whenever a content API is wired up —
 * everything that consumes getBookPages() only cares about the returned shape:
 * [{ pageNumber, content }, ...]
 */

const FILLER_SENTENCES = [
  "The wind outside carried a quiet sense of change, and for a moment the world seemed to hold its breath.",
  "She turned the thought over again, the way one turns a smooth stone in their palm, searching for an edge.",
  "There was a particular kind of silence that only existed in rooms full of unanswered questions.",
  "Somewhere beyond the horizon, the answer waited, patient and unhurried, for someone willing to look.",
  "He realized, not for the first time, that certainty was often just fear wearing a more confident coat.",
  "The pages between them held more truth than either had been ready to admit out loud.",
  "It was the kind of morning that made promises it had no real intention of keeping.",
  "Time moved differently here — not faster, not slower, just more honestly.",
  "What she had once called fate now looked, in hindsight, suspiciously like a series of small choices.",
  "The room remembered things the people in it had long since forgotten.",
  "Every ending, he thought, was just a beginning wearing a disguise.",
  "There are versions of every story we never get to read, and that, too, is a kind of story.",
  "The further they went, the clearer it became that the destination had never been the point.",
  "Some doors close so quietly you don't notice until you're already walking away from them.",
  "In the end, all anyone really wanted was to be understood, even briefly, even by a stranger.",
];

function seedFromString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getBookPages(book) {
  const seed = seedFromString(book.title + book.author);
  const rand = mulberry32(seed);

  // 8–12 pages, deterministic per book
  const pageCount = 8 + Math.floor(rand() * 5);

  const opening = book.description;
  const pages = [];

  for (let i = 0; i < pageCount; i++) {
    let paragraphs = [];

    if (i === 0) {
      paragraphs.push(opening);
    }

    const sentenceCount = 5 + Math.floor(rand() * 4);
    const para = [];
    for (let s = 0; s < sentenceCount; s++) {
      const idx = Math.floor(rand() * FILLER_SENTENCES.length);
      para.push(FILLER_SENTENCES[idx]);
    }
    paragraphs.push(para.join(" "));

    const sentenceCount2 = 4 + Math.floor(rand() * 4);
    const para2 = [];
    for (let s = 0; s < sentenceCount2; s++) {
      const idx = Math.floor(rand() * FILLER_SENTENCES.length);
      para2.push(FILLER_SENTENCES[idx]);
    }
    paragraphs.push(para2.join(" "));

    if (i === pageCount - 1) {
      paragraphs.push(
        `And so the story of "${book.title}" drew to its close — though, as ${book.author} so often reminds us, every great book lingers long after its final page.`
      );
    }

    pages.push({
      pageNumber: i + 1,
      content: paragraphs,
    });
  }

  return pages;
}

export function getEstimatedReadingTime(pages) {
  // ~200 words per minute, ~80 words per generated paragraph block
  const totalParagraphs = pages.reduce((sum, p) => sum + p.content.length, 0);
  const estimatedWords = totalParagraphs * 70;
  const minutes = Math.max(1, Math.round(estimatedWords / 200));
  return minutes;
}
