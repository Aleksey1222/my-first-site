let totalLikes = 0;

function updateImageCounter() {
    const visibleImages = document.querySelectorAll('.image-card:not(.hidden-card)');
    const counterElement = document.getElementById('image-counter');
    if (counterElement) {
        counterElement.textContent = visibleImages.length;
    }
}

function updateTotalLikesDisplay() {
    const totalLikesElement = document.getElementById('total-likes');
    if (totalLikesElement) {
        totalLikesElement.textContent = totalLikes;
    }
}

function setupLikes() {
    const likeButtons = document.querySelectorAll('.like-btn');
    
    likeButtons.forEach(button => {
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        newButton.addEventListener('click', function(e) {
            e.stopPropagation();
            const likesSpan = this.querySelector('.like-count');
            let currentCount = parseInt(likesSpan.textContent);
            const heartIcon = this.querySelector('i');
            
            if (this.classList.contains('liked')) {
                currentCount--;
                totalLikes--;
                this.classList.remove('liked');
                heartIcon.classList.remove('fas');
                heartIcon.classList.add('far');
            } else {
                currentCount++;
                totalLikes++;
                this.classList.add('liked');
                heartIcon.classList.remove('far');
                heartIcon.classList.add('fas');
            }
            
            likesSpan.textContent = currentCount;
            updateTotalLikesDisplay();
            
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            const allCards = document.querySelectorAll('.image-card');
            
            allCards.forEach(card => {
                if (filterValue === 'all') {
                    card.classList.remove('hidden-card');
                } else {
                    const category = card.getAttribute('data-category');
                    if (category === filterValue) {
                        card.classList.remove('hidden-card');
                    } else {
                        card.classList.add('hidden-card');
                    }
                }
            });
            
            updateImageCounter();
        });
    });
}

function setupViewToggle() {
    const gridBtn = document.getElementById('grid-view');
    const listBtn = document.getElementById('list-view');
    const galleryGrid = document.getElementById('image-gallery');
    
    if (gridBtn && listBtn && galleryGrid) {
        gridBtn.addEventListener('click', () => {
            galleryGrid.classList.remove('list-view');
            gridBtn.classList.add('active');
            listBtn.classList.remove('active');
        });
        
        listBtn.addEventListener('click', () => {
            galleryGrid.classList.add('list-view');
            listBtn.classList.add('active');
            gridBtn.classList.remove('active');
        });
    }
}

function openModal(btn) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const card = btn.closest('.image-card');
    const img = card.querySelector('.gallery-img');
    
    if (modal && modalImg && img) {
        modal.style.display = 'block';
        modalImg.src = img.src;
    }
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

document.addEventListener('click', function(e) {
    const modal = document.getElementById('imageModal');
    if (e.target === modal) {
        closeModal();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    console.log('Галерея загружена!');
    setupLikes();
    setupFilters();
    setupViewToggle();
    updateImageCounter();
    
    totalLikes = 0;
    document.querySelectorAll('.like-count').forEach(span => {
        totalLikes += parseInt(span.textContent);
    });
    updateTotalLikesDisplay();
});