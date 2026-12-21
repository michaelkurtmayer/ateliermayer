// A credit under a caption: line breaks kept, *titles* in italics,
// [text](https://…) a link (e.g. to a data licence, which CC BY asks for)
export const creditHtml = (text: string) =>
  text
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s"]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\n/g, '<br />');
