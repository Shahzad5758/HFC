/* script.js */

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Sticky Navbar shadow on scroll
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // Menu Filtering Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            menuItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (category === 'All' || itemCategory === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Admin Panel Toggle from Footer
    const adminTrigger = document.getElementById('admin-trigger');
    const adminPanel = document.getElementById('admin');

    if (adminTrigger && adminPanel) {
        adminTrigger.addEventListener('click', () => {
            if (adminPanel.style.display === 'none') {
                adminPanel.style.display = 'block';
                // Scroll to admin panel
                adminPanel.scrollIntoView({ behavior: 'smooth' });
            } else {
                adminPanel.style.display = 'none';
            }
        });
    }

    // Admin Form Logic: Adding New Menu Item
    const addItemForm = document.getElementById('add-item-form');
    const menuGrid = document.getElementById('menu-grid');

    addItemForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get values
        const name = document.getElementById('item-name').value;
        const category = document.getElementById('item-category').value;

        // Image Placeholders based on category
        let imgUrl = 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=300'; // Default Burger
        if (category === 'Broast') imgUrl = 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=300';
        if (category === 'Fries') imgUrl = 'https://images.unsplash.com/photo-1573082818143-221683d30ec3?q=80&w=300';
        if (category === 'Deals') imgUrl = 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?q=80&w=300';

        // Create new item element
        const newItem = document.createElement('div');
        newItem.className = 'menu-item';
        newItem.setAttribute('data-category', category);
        newItem.innerHTML = `
            <img src="${imgUrl}" alt="${name}" referrerPolicy="no-referrer">
            <div class="menu-info">
                <h4>${name}</h4>
            </div>
        `;

        // Add to grid
        menuGrid.appendChild(newItem);

        // Success Feedback
        const addBtn = document.getElementById('add-btn');
        const originalText = addBtn.innerText;
        addBtn.innerText = 'Item Added!';
        addBtn.style.backgroundColor = '#1a1a1a';

        setTimeout(() => {
            addBtn.innerText = originalText;
            addBtn.style.backgroundColor = '';
        }, 2000);

        // Reset form
        addItemForm.reset();

        // Re-apply current filter if any
        const activeTab = document.querySelector('.tab-btn.active');
        if (activeTab) {
            const currentCat = activeTab.getAttribute('data-category');
            if (currentCat !== 'All' && currentCat !== category) {
                newItem.style.display = 'none';
            }
        }
    });

    // Smooth Scroll Offset for sticky header
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        });
    });
});
