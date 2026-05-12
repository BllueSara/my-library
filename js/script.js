// ========== Books Database ==========
const books = [
    { id: 1, title: "مئة عام من العزلة", author: "غابرييل غارسيا ماركيز", category: "أدب", icon: "📕", available: true },
    { id: 2, title: "الأسود يليق بك", author: "أحلام مستغانمي", category: "أدب", icon: "📗", available: true },
    { id: 3, title: "موجز تاريخ الزمن", author: "ستيفن هوكينغ", category: "علوم", icon: "📘", available: false },
    { id: 4, title: "تاريخ الأندلس", author: "حسين مؤنس", category: "تاريخ", icon: "📙", available: true },
    { id: 5, title: "تعلم Python في 24 ساعة", author: "كاترين جامول", category: "برمجة", icon: "📕", available: true },
    { id: 6, title: "البداية والنهاية", author: "ابن كثير", category: "ديني", icon: "📗", available: true },
    { id: 7, title: "ساق البامبو", author: "سعود السنعوسي", category: "أدب", icon: "📘", available: false },
    { id: 8, title: "JavaScript: الدليل الشامل", author: "ديفيد فلاناجان", category: "برمجة", icon: "📙", available: true },
    { id: 9, title: "الكون الأنيق", author: "براين غرين", category: "علوم", icon: "📕", available: true },
    { id: 10, title: "حياة في الإدارة", author: "غازي القصيبي", category: "أدب", icon: "📗", available: true },
    { id: 11, title: "تاريخ العرب الحديث", author: "رأفت غنيمي الشيخ", category: "تاريخ", icon: "📘", available: true },
    { id: 12, title: "صحيح البخاري", author: "الإمام البخاري", category: "ديني", icon: "📙", available: true }
];

// ========== Display Books ==========
function displayBooks(filteredBooks) {
    const grid = document.getElementById('booksGrid');
    const count = document.getElementById('resultsCount');
    
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (filteredBooks.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center py-5"><h4>😔 لم يتم العثور على نتائج</h4></div>';
        count.textContent = '';
        return;
    }
    
    count.textContent = `📊 عدد النتائج: ${filteredBooks.length} كتاب`;
    
    filteredBooks.forEach(book => {
        const statusBadge = book.available 
            ? '<span class="badge-available">✅ متوفر</span>'
            : '<span class="badge-borrowed">❌ مستعار</span>';
        
        const cardHtml = `
            <div class="col-md-4 col-lg-3">
                <div class="book-card">
                    <div class="book-cover">${book.icon}</div>
                    <div class="book-info">
                        <div class="book-title">${book.title}</div>
                        <div class="book-author">✍️ ${book.author}</div>
                        <span class="book-category">${book.category}</span>
                        <div class="mt-2">${statusBadge}</div>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += cardHtml;
    });
}

// ========== Search & Filter ==========
function filterBooks() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    
    if (!searchInput || !categoryFilter) return;
    
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    
    const filtered = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchText) || 
                            book.author.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === 'all' || book.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    
    displayBooks(filtered);
}

// ========== Contact Form ==========
function sendMessage() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const alert = document.getElementById('formAlert');
    
    if (!name || !email || !subject || !message) {
        alert.classList.remove('alert-success', 'd-none');
        alert.classList.add('alert-danger');
        alert.innerHTML = '⚠️ الرجاء تعبئة جميع الحقول';
        return;
    }
    
    // Show success message
    alert.classList.remove('alert-danger', 'd-none');
    alert.classList.add('alert-success');
    alert.innerHTML = '✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.';
    
    // Clear form
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('subject').value = '';
    document.getElementById('message').value = '';
    
    // Hide alert after 4 seconds
    setTimeout(() => {
        alert.classList.add('d-none');
    }, 4000);
}

// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', () => {
    // Books page
    if (document.getElementById('booksGrid')) {
        displayBooks(books);
        document.getElementById('searchInput').addEventListener('input', filterBooks);
        document.getElementById('categoryFilter').addEventListener('change', filterBooks);
    }
});
