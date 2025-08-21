// --- NEW: Selectors for new elements ---
const markdownInput = document.getElementById('markdown-input');
const htmlOutput = document.getElementById('html-output');
const copyBtn = document.getElementById('copy-html-btn');
const copyNotification = document.getElementById('copy-notification');

// The function that converts Markdown to HTML
function renderMarkdown() {
    let inputText = markdownInput.value;

    // --- NEW: Save to localStorage ---
    localStorage.setItem('markdownContent', inputText);

    // --- UPDATED: Improved parsing with more features ---

    // Convert Headers (e.g., # Heading 1)
    inputText = inputText.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    inputText = inputText.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    inputText = inputText.replace(/^### (.*$)/gim, '<h3>$1</h3>');

    // Convert Blockquotes (e.g., > quote)
    inputText = inputText.replace(/^\> (.*$)/gim, '<blockquote>$1</blockquote>');
    
    // Convert Bold (e.g., **bold text**)
    inputText = inputText.replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>');

    // Convert Italics (e.g., *italic text*)
    inputText = inputText.replace(/\*(.*)\*/gim, '<em>$1</em>');
    
    // --- NEW: Convert Strikethrough, Inline Code, HR, and Links ---
    // Strikethrough (e.g., ~~text~~)
    inputText = inputText.replace(/\~\~(.*)\~\~/gim, '<del>$1</del>');
    // Inline Code (e.g., `code`)
    inputText = inputText.replace(/\`(.*)\`/gim, '<code>$1</code>');
    // Horizontal Rule (e.g., ---)
    inputText = inputText.replace(/^(---|\*\*\*)$/gim, '<hr>');
    // Links (e.g., [title](url))
    inputText = inputText.replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2" target="_blank">$1</a>');

    // Convert List Items (handles multiple lines)
    inputText = inputText.replace(/^\* (.*$)/gim, '<li>$1</li>');
    inputText = inputText.replace(/^\- (.*$)/gim, '<li>$1</li>');
    inputText = inputText.replace(/<\/li>\n<li>/gim, '</li><li>'); // Join adjacent list items
    inputText = inputText.replace(/(<li>.*<\/li>)/gim, '<ul>$1</ul>'); // Wrap in <ul>

    // Convert Paragraphs (handles line breaks)
    inputText = inputText.replace(/^\s*([^\n<])/gm, '<p>$1');
    inputText = inputText.replace(/([^\n])(\n\n)/g, '$1</p><p>');
    inputText = inputText.replace(/([^\n<])\s*$/g, '$1</p>');
    // Cleanup empty paragraphs that might be created
    inputText = inputText.replace(/<p><\/p>/gim, '');


    htmlOutput.innerHTML = inputText;
}


// --- NEW: "Copy HTML" button logic ---
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(htmlOutput.innerHTML)
        .then(() => {
            // Show notification
            copyNotification.classList.add('show');
            // Hide notification after 2 seconds
            setTimeout(() => {
                copyNotification.classList.remove('show');
            }, 2000);
        })
        .catch(err => {
            console.error('Failed to copy text: ', err);
        });
});

// Add an event listener that calls the function every time you type
markdownInput.addEventListener('input', renderMarkdown);

// --- NEW: Load from localStorage on page load ---
document.addEventListener('DOMContentLoaded', () => {
    const savedContent = localStorage.getItem('markdownContent');
    if (savedContent) {
        markdownInput.value = savedContent;
    } else {
         // Initial placeholder text if nothing is saved
        markdownInput.value = `# Welcome to your Upgraded Previewer!

## Now with more features:
* Auto-saving to your browser
* A "Copy HTML" button
* Support for [links](https://www.google.com), \`inline code\`, and ~~strikethrough~~.

> This is a blockquote.

---

Try typing some Markdown on the left!`;
    }
    renderMarkdown(); // Render the initial text
});