// --- SELECTORS ---
const markdownInput = document.getElementById('markdown-input');
const htmlOutput = document.getElementById('html-output');
const copyBtn = document.getElementById('copy-html-btn');
const copyNotification = document.getElementById('copy-notification');

// --- RENDER FUNCTION ---
function renderMarkdown() {
    let text = markdownInput.value;

    // Save the raw text to localStorage
    localStorage.setItem('markdownContent', text);

    // --- Conversion Logic ---
    // Block Elements first (headers, lists, etc.)
    text = text.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    text = text.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    text = text.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    text = text.replace(/^\> (.*$)/gim, '<blockquote>$1</blockquote>');
    text = text.replace(/^(---|\*\*\*)$/gim, '<hr>');
    
    // List items (unordered)
    text = text.replace(/^\* (.*$)/gim, '<li>$1</li>');
    text = text.replace(/^\- (.*$)/gim, '<li>$1</li>');
    // Wrap adjacent list items in a single <ul>
    text = text.replace(/((<li>.*<\/li>\s*)+)/g, '<ul>\n$1</ul>\n');


    // Inline Elements next (bold, italic, links, etc.)
    text = text.replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2" target="_blank">$1</a>');
    text = text.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>');
    text = text.replace(/\*(.*?)\*/gim, '<em>$1</em>');
    text = text.replace(/\~\~(.*?)\~\~/gim, '<del>$1</del>');
    text = text.replace(/\`(.*?)\`/gim, '<code>$1</code>');

    // Handle paragraphs and line breaks last
    text = text.split('\n').map(line => {
        if (line.trim() === '') return '';
        if (line.match(/<(h|ul|li|blockquote|hr)/)) {
            return line;
        }
        return `<p>${line}</p>`;
    }).join('');

    htmlOutput.innerHTML = text;
}


// --- EVENT LISTENERS ---

// --- FIXED: "Copy HTML" button logic ---
// This version is safer and doesn't change the button text,
// relying only on the "Copied!" notification which is more reliable.
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(htmlOutput.innerHTML)
        .then(() => {
            // On success, show the notification
            copyNotification.classList.add('show');
            setTimeout(() => {
                copyNotification.classList.remove('show');
            }, 2000);
        })
        .catch(err => {
            // On failure, log an error and alert the user
            console.error('Failed to copy text: ', err);
            alert('Could not copy text to clipboard.');
        });
});

// Update preview on every input change
markdownInput.addEventListener('input', renderMarkdown);


// --- INITIAL LOAD ---
document.addEventListener('DOMContentLoaded', () => {
    const savedContent = localStorage.getItem('markdownContent');
    if (savedContent) {
        markdownInput.value = savedContent;
    } else {
        // Initial placeholder text if nothing is saved
        markdownInput.value = `# Welcome!

## This is a corrected and working version.
The bug from before has been fixed.

- List item one
- List item two

> This version is more reliable.

[This is a link](https://www.google.com) and this is **bold text**.`;
    }
    renderMarkdown();
});