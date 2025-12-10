// ADMIN BOOK MANAGEMENT
const bookForm = document.getElementById('bookForm');
const bookList = document.getElementById('bookList');
const bookCount = document.getElementById('bookCount');
const books = [];

if (bookForm) {
    bookForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const book = {
            title: document.getElementById('title').value,
            author: document.getElementById('author').value,
            year: document.getElementById('year').value
        };

        books.push(book);
        renderBookList();
        bookForm.reset();
        
        // Show success message
        showMessage(`"${book.title}" added to library`, 'success');
    });
}

function renderBookList() {
    if (!bookList) return;
    
    // Update book count
    if (bookCount) {
        bookCount.textContent = `${books.length} ${books.length === 1 ? 'book' : 'books'}`;
    }
    
    // Clear current list
    bookList.innerHTML = '';
    
    if (books.length === 0) {
        // Show empty state
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.innerHTML = `<p>No books added yet. Add your first book above.</p>`;
        bookList.appendChild(emptyState);
        return;
    }
    
    // Add each book
    books.forEach((book, index) => {
        const bookItem = document.createElement('div');
        bookItem.className = 'book-item';
        
        bookItem.innerHTML = `
            <div class="book-info">
                <h4>${book.title}</h4>
                <p>${book.author} • ${book.year}</p>
            </div>
            <div class="book-actions">
                <button type="button" data-index="${index}">Remove</button>
            </div>
        `;
        
        bookList.appendChild(bookItem);
    });
    
    // Add event listeners to delete buttons
    document.querySelectorAll('.book-actions button').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            const bookTitle = books[index].title;
            books.splice(index, 1);
            renderBookList();
            showMessage(`"${bookTitle}" removed from library`, 'info');
        });
    });
}

function showMessage(text, type) {
    // Remove existing message
    const existingMsg = document.querySelector('.message-popup');
    if (existingMsg) existingMsg.remove();
    
    // Create new message
    const message = document.createElement('div');
    message.className = `message-popup ${type}`;
    message.textContent = text;
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(message);
    
    // Remove after 3 seconds
    setTimeout(() => {
        message.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => message.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize book list on page load
if (bookList) {
    renderBookList();
}