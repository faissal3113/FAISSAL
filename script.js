// ===== Faissal Shop 31 - JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
    
    // ===== Variables =====
    let cartCount = 0;
    const cartCountElement = document.querySelector('.cart-count');
    const categoryItems = document.querySelectorAll('.category-item');
    const productCategories = document.querySelectorAll('.product-category');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartIcon = document.getElementById('cart-icon');
    const ctaButton = document.querySelector('.cta-button');

    // ===== Category Click Handler =====
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            const category = item.dataset.category;
            scrollToCategory(category);
        });
    });

    // ===== Scroll to Category =====
    function scrollToCategory(category) {
        const targetSection = document.querySelector(`[data-category="${category}"]`);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    // ===== Add to Cart Functionality =====
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productCard = e.target.closest('.product-card');
            const productName = productCard.querySelector('h4').textContent;
            const productPrice = productCard.querySelector('.price').textContent;
            
            // Add to cart
            cartCount++;
            updateCartCount();
            
            // Show notification
            showNotification(`تمت إضافة "${productName}" للسلة`, 'success');
            
            // Button animation
            animateButton(e.target);
        });
    });

    // ===== Update Cart Count =====
    function updateCartCount() {
        cartCountElement.textContent = cartCount;
        
        // Animate the cart icon
        cartIcon.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartIcon.style.transform = 'scale(1)';
        }, 200);
    }

    // ===== Button Animation =====
    function animateButton(button) {
        const originalText = button.textContent;
        button.textContent = '✓ تمت الإضافة';
        button.style.background = 'linear-gradient(135deg, #10B981 0%, #34D399 100%)';
        button.style.borderColor = '#10B981';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.style.borderColor = '';
        }, 2000);
    }

    // ===== Show Notification =====
    function showNotification(message, type = 'success') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #6B21A8 0%, #A855F7 100%);
            color: white;
            padding: 15px 30px;
            border-radius: 50px;
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 1rem;
            font-weight: 600;
            box-shadow: 0 10px 40px rgba(107, 33, 168, 0.5);
            z-index: 10000;
            animation: slideUp 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideDown 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // ===== CTA Button Handler =====
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            scrollToProducts();
        });
    }

    // ===== Scroll to Products =====
    function scrollToProducts() {
        const productsSection = document.getElementById('products');
        if (productsSection) {
            productsSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    // ===== Cart Icon Click =====
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            if (cartCount === 0) {
                showNotification('السلة فارغة! أضف منتجات للشراء', 'info');
            } else {
                showNotification(`لديك ${cartCount} منتج في السلة`, 'info');
            }
        });
    }

    // ===== Add Scroll Animation =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe product cards
    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // ===== Add Keyframe Animations Dynamically =====
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
        
        @keyframes slideDown {
            from {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            to {
                opacity: 0;
                transform: translateX(-50%) translateY(30px);
            }
        }
    `;
    document.head.appendChild(style);

    // ===== Smooth Scroll for All Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    console.log('✅ Faissal Shop 31 - تم تحميل الموقع بنجاح');
});
