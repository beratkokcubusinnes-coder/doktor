export function processContentWithTOC(content: string) {
    if (typeof window === 'undefined') return { firstPart: content, secondPart: '', hasTOC: false };

    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'text/html');

    // 1. Add IDs to headings
    const headings = doc.querySelectorAll('h2, h3');
    headings.forEach((heading, index) => {
        if (!heading.id) {
            heading.id = `toc-heading-${index}`;
        }
    });

    // 2. Split content after the first paragraph
    const bodyChildren = Array.from(doc.body.children);
    const firstParagraphIndex = bodyChildren.findIndex(el => el.tagName === 'P');

    let firstPart = '';
    let secondPart = '';
    let hasTOC = headings.length > 0;

    if (firstParagraphIndex !== -1) {
        // Includes the first paragraph in the first part
        firstPart = bodyChildren.slice(0, firstParagraphIndex + 1).map(el => el.outerHTML).join('');
        secondPart = bodyChildren.slice(firstParagraphIndex + 1).map(el => el.outerHTML).join('');
    } else {
        // If no paragraph found, put everything in second part (or reverse)
        firstPart = '';
        secondPart = doc.body.innerHTML;
    }

    // If firstPart is empty, let's just use the whole thing as secondPart
    if (!firstPart) {
        return { firstPart: '', secondPart: doc.body.innerHTML, hasTOC };
    }

    return { firstPart, secondPart, hasTOC };
}
