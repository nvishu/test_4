        // Define all data at the beginning
        const cakes = [
            {
                "id": 1,
                "name": "Chocolate Symphony",
                "description": "Triple-layer Belgian chocolate cake with rich ganache and gold leaf accents",
                "price": "₹450",
                "originalPrice": 450,
                "category": "Chocolate",
                "rating": 4.9,
                "image": "https://imgs.search.brave.com/3S1fNrEKdt_CtgPixEa88Gtcdy0HupH2_J6S8tXe3_0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y291bnRyeW92ZW4u/Y29tL3Byb2R1Y3RJ/bWFnZXMvd2VicC9i/aWcvY2hvY29sYXRl/LXN5bXBob255LWNh/a2Uud2VicA"
            },
            {
                "id": 2,
                "name": "Velvet Elegance",
                "description": "Classic red velvet with cream cheese frosting and edible rose petals",
                "price": "₹520",
                "originalPrice": 520,
                "category": "Signature",
                "rating": 4.8,
                "image": "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                "id": 3,
                "name": "French Vanilla Dream",
                "description": "Light vanilla sponge with Madagascar vanilla buttercream and fresh berries",
                "price": "₹380",
                "originalPrice": 380,
                "category": "Classic",
                "rating": 4.7,
                "image": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                "id": 4,
                "name": "Berry Bliss",
                "description": "Mixed berry compote with vanilla chiffon and whipped cream",
                "price": "₹480",
                "originalPrice": 480,
                "category": "Seasonal",
                "rating": 4.9,
                "image": "https://images.unsplash.com/photo-1508737804141-4c3b688e2546?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                "id": 5,
                "name": "Carrot Supreme",
                "description": "Spiced carrot cake with walnuts, pineapple, and cream cheese frosting",
                "price": "₹420",
                "originalPrice": 420,
                "category": "Specialty",
                "rating": 4.8,
                "image": "https://imgs.search.brave.com/4FRJgQ8KUC56zrt_ybSXvKYGFL5-hIk5yMbNjBzZM90/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDYv/NDcxLzM4Ni9zbWFs/bC9ob21lbWFkZS1z/bGljZWQtY2Fycm90/LWNha2Utb24tcGxh/dGUtY2xvc2UtdXAt/cGhvdG8uanBlZw"
            },
            {
                "id": 6,
                "name": "Citrus Zest",
                "description": "Tangy lemon and lime cake with citrus glaze and candied zest",
                "price": "₹400",
                "originalPrice": 400,
                "category": "Citrus",
                "rating": 4.6,
                "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                "id": 7,
                "name": "Mocha Delight",
                "description": "Coffee-infused chocolate cake with espresso buttercream",
                "price": "₹460",
                "originalPrice": 460,
                "category": "Coffee",
                "rating": 4.7,
                "image": "https://images.unsplash.com/photo-1488477304112-4944851de03d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                "id": 8,
                "name": "Rainbow Fantasy",
                "description": "Seven colorful layers with Swiss meringue buttercream",
                "price": "₹550",
                "originalPrice": 550,
                "category": "Celebration",
                "rating": 5.0,
                "image": "https://imgs.search.brave.com/CGPyIUf4Ip0bWtpIUd7FE7iOu81_xtlm2vKeFqKdLDU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2FrZXNhbmRiYWtl/cy5jby51ay9maWxl/cy8xMDAwMC90aGUt/cmFpbmJvdy1mYW50/YXN5LWNha2UuanBn"
            },
            {
                "id": 9,
                "name": "Royal Pistachio",
                "description": "Premium pistachio cake with rosewater syrup and silver leaf",
                "price": "₹580",
                "originalPrice": 580,
                "category": "Premium",
                "rating": 4.9,
                "image": "https://imgs.search.brave.com/E9shruBQ-71BPbQE5ghZ-V4edCLJcQgIt8UO_9acPO0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/c2h1dHRlcnN0b2Nr/LmNvbS9pbWFnZS1w/aG90by9yYXNwYmVy/cnktY2FrZS1waXN0/YWNoaW8tb24tZGFy/ay0yNjBudy01Nzcz/MjczMTIuanBn"
            },
            {
                "id": 10,
                "name": "Mango Mousse",
                "description": "Fresh Alphonso mango mousse with sponge cake base",
                "price": "₹420",
                "originalPrice": 420,
                "category": "Seasonal",
                "rating": 4.8,
                "image": "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                "id": 11,
                "name": "Black Forest",
                "description": "Classic Black Forest with cherries and cream",
                "price": "₹450",
                "originalPrice": 450,
                "category": "Classic",
                "rating": 4.7,
                "image": "https://imgs.search.brave.com/gK7D2PYIwwxdcpieSxb1sKzqgAm3uNosDSpXkr4_bhU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMud2lubmkuaW4v/cHJvZHVjdC9wcmlt/YXJ5LzIwMjQvMS85/MzE4OC5qcGVnP2Rw/cj0xJnc9NDAw"
            },
            {
                "id": 12,
                "name": "Tiramisu Delight",
                "description": "Italian tiramisu with coffee soaked ladyfingers",
                "price": "₹490",
                "originalPrice": 490,
                "category": "Coffee",
                "rating": 4.9,
                "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            }
        ];

        const allCakes = [...cakes, 
            {
                "id": 13,
                "name": "Gulab Jamun Cake",
                "description": "Fusion cake with Indian Gulab Jamun flavors",
                "price": "₹440",
                "originalPrice": 440,
                "category": "Fusion",
                "rating": 4.8,
                "image": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                "id": 14,
                "name": "Coconut Paradise",
                "description": "Fresh coconut cake with tropical flavors",
                "price": "₹410",
                "originalPrice": 410,
                "category": "Tropical",
                "rating": 4.6,
                "image": "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                "id": 15,
                "name": "Saffron Elixir",
                "description": "Premium saffron infused cake with nuts",
                "price": "₹620",
                "originalPrice": 620,
                "category": "Premium",
                "rating": 4.9,
                "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            },
            {
                "id": 16,
                "name": "Choco Hazelnut",
                "description": "Chocolate hazelnut crunch with praline",
                "price": "₹480",
                "originalPrice": 480,
                "category": "Chocolate",
                "rating": 4.7,
                "image": "https://imgs.search.brave.com/78DhvBc8BARs5OPMuk6hjEm9BjaVS4urZxm-GuAfK-Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuaW1tZWRpYXRl/LmNvLnVrL3Byb2R1/Y3Rpb24vdm9sYXRp/bGUvc2l0ZXMvMzAv/MjAyMi8xMS9TdG9y/ZWN1cGJvYXJkLWNo/b2NvbGF0ZS1oYXpl/bG51dC1jYWtlLTY1/NWY2OTkuanBnP3F1/YWxpdHk9OTAmcmVz/aXplPTcwOCw2NDM"
            }
        ];

        const testimonials = [
            {
                "id": 1,
                "name": "Priya Sharma",
                "role": "Wedding Planner",
                "text": "The wedding cake was absolutely stunning! Not only beautiful but delicious. Our guests are still talking about it months later. Fresh Cake House made our special day perfect.",
                "rating": 5,
                "image": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            },
            {
                "id": 2,
                "name": "Raj Patel",
                "role": "Corporate Client",
                "text": "We order cakes for all our corporate events. Fresh Cake House never disappoints. Professional service, stunning presentation, and most importantly, incredible taste!",
                "rating": 5,
                "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            },
            {
                "id": 3,
                "name": "Ananya Singh",
                "role": "Regular Customer",
                "text": "My family's go-to for birthdays for 5 years now. The cakes are always fresh, moist, and beautifully decorated. Their custom designs are simply magical!",
                "rating": 5,
                "image": "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
            }
        ];

        // DOM Elements
        const mobileMenuButton = document.getElementById("mobileMenuButton");
        const mobileMenu = document.getElementById("mobileMenu");
        const cookieConsent = document.getElementById("cookieConsent");
        const cakesContainer = document.getElementById("cakesContainer");
        const testimonialsContainer = document.getElementById("testimonialsContainer");
        const cartModal = document.getElementById("cartModal");
        const cartItems = document.getElementById("cartItems");
        const emptyCart = document.getElementById("emptyCart");
        const cartCountBadge = document.getElementById("cartCountBadge");
        const headerCartCount = document.getElementById("headerCartCount");
        const mobileCartCount = document.getElementById("mobileCartCount");
        const cartSubtotal = document.getElementById("cartSubtotal");
        const cartTotal = document.getElementById("cartTotal");

        // Initialize the page
        document.addEventListener("DOMContentLoaded", function() {
            // Show cookie consent if not accepted
            if (!localStorage.getItem("cookiesAccepted")) {
                setTimeout(() => {
                    cookieConsent.classList.remove("hidden");
                }, 2000);
            }

            // Generate cakes
            generateCakes();
            
            // Generate testimonials
            generateTestimonials();
            
            // Setup event listeners
            setupEventListeners();
            
            // Smooth scrolling for navigation links
            setupSmoothScrolling();
            
            // Add scroll animations
            setupScrollAnimations();
            
            // Update cart count
            updateCartCount();
        });

        // Generate cake cards
        function generateCakes() {
            if (!cakesContainer) return;
            
            cakesContainer.innerHTML = "";
            
            cakes.forEach(cake => {
                const cakeCard = document.createElement("div");
                cakeCard.className = "cake-card bg-white rounded-3xl overflow-hidden shadow-xl transition-all duration-300 border border-gray-100";
                
                cakeCard.innerHTML = `
                    <div class="relative overflow-hidden">
                        <img 
                            src="${cake.image}" 
                            alt="${cake.name}" 
                            class="w-full h-64 object-cover transition-transform duration-500"
                            loading="lazy"
                        >
                        <div class="absolute top-4 right-4 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                            ${cake.category}
                        </div>
                        <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                            <div class="flex items-center text-white">
                                ${generateStars(cake.rating)}
                                <span class="ml-2 text-sm font-semibold">${cake.rating}</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-start mb-3">
                            <h3 class="text-xl font-bold text-gray-800">${cake.name}</h3>
                            <span class="text-2xl font-bold gradient-text">${cake.price}</span>
                        </div>
                        <p class="text-gray-600 mb-6 leading-relaxed">${cake.description}</p>
                        <div class="flex items-center justify-between">
                            <span class="text-sm text-gray-500"><i class="fas fa-clock mr-1"></i> 48h advance order</span>
                            <button class="bg-gradient-to-r from-cake-pink to-primary text-white px-5 py-2 rounded-full font-semibold hover:shadow-lg transition-all hover-lift" onclick="addToCart(${cake.id})">
                                <i class="fas fa-plus mr-2"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                `;
                
                cakesContainer.appendChild(cakeCard);
            });
        }

        // Generate testimonials
        function generateTestimonials() {
            if (!testimonialsContainer) return;
            
            testimonialsContainer.innerHTML = "";
            
            testimonials.forEach(testimonial => {
                const testimonialCard = document.createElement("div");
                testimonialCard.className = "bg-white p-8 rounded-3xl shadow-xl hover-lift transition border border-gray-100";
                
                testimonialCard.innerHTML = `
                    <div class="flex items-center mb-6">
                        <div class="relative">
                            <img 
                                src="${testimonial.image}" 
                                alt="${testimonial.name}" 
                                class="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                                loading="lazy"
                            >
                            <div class="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                <i class="fas fa-quote-left text-white text-xs"></i>
                            </div>
                        </div>
                        <div class="ml-6">
                            <h4 class="font-bold text-xl">${testimonial.name}</h4>
                            <p class="text-gray-600">${testimonial.role}</p>
                        </div>
                    </div>
                    <div class="mb-6">
                        ${generateStars(testimonial.rating)}
                    </div>
                    <p class="text-gray-700 italic text-lg leading-relaxed">"${testimonial.text}"</p>
                    <div class="mt-6 pt-6 border-t border-gray-100 text-right">
                        <span class="text-sm text-gray-500"><i class="fas fa-calendar-alt mr-1"></i> 2 weeks ago</span>
                    </div>
                `;
                
                testimonialsContainer.appendChild(testimonialCard);
            });
        }

        // Generate star rating
        function generateStars(rating) {
            let stars = "";
            for (let i = 1; i <= 5; i++) {
                if (i <= Math.floor(rating)) {
                    stars += '<i class="fas fa-star text-yellow-400"></i>';
                } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
                    stars += '<i class="fas fa-star-half-alt text-yellow-400"></i>';
                } else {
                    stars += '<i class="far fa-star text-yellow-400"></i>';
                }
            }
            return stars;
        }

        // Cart Functions
        function openCart() {
            cartModal.classList.remove('hidden');
            setTimeout(() => {
                cartModal.querySelector('.fixed.right-0').classList.remove('translate-x-full');
            }, 10);
            renderCart();
        }

        function closeCart() {
            cartModal.querySelector('.fixed.right-0').classList.add('translate-x-full');
            setTimeout(() => {
                cartModal.classList.add('hidden');
            }, 300);
        }

        function addToCart(cakeId) {
            const cake = cakes.find(c => c.id === cakeId) || allCakes.find(c => c.id === cakeId);
            if (!cake) return;

            const existingItem = cart.find(item => item.id === cakeId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: cake.id,
                    name: cake.name,
                    price: cake.originalPrice,
                    image: cake.image,
                    quantity: 1
                });
            }

            saveCart();
            updateCartCount();
            showNotification(`Added "${cake.name}" to cart!`);
            
            // Auto-open cart on mobile
            if (window.innerWidth < 768) {
                openCart();
            }
        }

        function removeFromCart(cakeId) {
            cart = cart.filter(item => item.id !== cakeId);
            saveCart();
            updateCartCount();
            renderCart();
            showNotification("Item removed from cart");
        }

        function updateQuantity(cakeId, change) {
            const item = cart.find(item => item.id === cakeId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(cakeId);
                } else {
                    saveCart();
                    updateCartCount();
                    renderCart();
                }
            }
        }

        function saveCart() {
            localStorage.setItem('cart', JSON.stringify(cart));
        }

        function updateCartCount() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountBadge.textContent = totalItems;
            headerCartCount.textContent = totalItems;
            mobileCartCount.textContent = totalItems;
        }

        function renderCart() {
            if (cart.length === 0) {
                emptyCart.classList.remove('hidden');
                cartItems.innerHTML = '';
                cartSubtotal.textContent = '₹0';
                cartTotal.textContent = '₹50';
                return;
            }

            emptyCart.classList.add('hidden');
            
            let subtotal = 0;
            cartItems.innerHTML = '';
            
            cart.forEach(item => {
                subtotal += item.price * item.quantity;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item-enter bg-gray-50 rounded-xl p-4 flex items-center space-x-4';
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="w-20 h-20 rounded-lg object-cover">
                    <div class="flex-grow">
                        <h4 class="font-bold text-gray-800">${item.name}</h4>
                        <p class="text-cake-brown font-bold">₹${item.price}</p>
                        <div class="flex items-center space-x-3 mt-2">
                            <button onclick="updateQuantity(${item.id}, -1)" class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300">
                                <i class="fas fa-minus text-sm"></i>
                            </button>
                            <span class="font-bold">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300">
                                <i class="fas fa-plus text-sm"></i>
                            </button>
                            <button onclick="removeFromCart(${item.id})" class="ml-4 text-red-500 hover:text-red-700">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                    <div class="text-right">
                        <p class="font-bold text-lg">₹${item.price * item.quantity}</p>
                    </div>
                `;
                cartItems.appendChild(cartItem);
            });

            const deliveryCharge = subtotal > 2000 ? 0 : 50;
            const total = subtotal + deliveryCharge;

            cartSubtotal.textContent = `₹${subtotal}`;
            document.getElementById('deliveryCharge').textContent = deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`;
            cartTotal.textContent = `₹${total}`;
        }

        function checkout() {
            if (cart.length === 0) {
                showNotification("Your cart is empty!");
                return;
            }
            
            showNotification("Redirecting to checkout...");
            // In real implementation, redirect to checkout page
            setTimeout(() => {
                alert(`Order placed successfully! Total: ${cartTotal.textContent}`);
                cart = [];
                saveCart();
                updateCartCount();
                closeCart();
                renderCart();
            }, 1000);
        }

        // Setup event listeners
        function setupEventListeners() {
            // Mobile menu toggle
            if (mobileMenuButton && mobileMenu) {
                mobileMenuButton.addEventListener("click", function() {
                    mobileMenu.classList.toggle("hidden");
                    const icon = mobileMenuButton.querySelector("i");
                    if (mobileMenu.classList.contains("hidden")) {
                        icon.className = "fas fa-bars text-2xl";
                    } else {
                        icon.className = "fas fa-times text-2xl";
                    }
                });
            }

            // Contact form submission
            const contactForm = document.getElementById("contactForm");
            if (contactForm) {
                contactForm.addEventListener("submit", function(e) {
                    e.preventDefault();
                    // Show success message
                    const submitBtn = contactForm.querySelector('button[type="submit"]');
                    const originalText = submitBtn.innerHTML;
                    submitBtn.innerHTML = '<i class="fas fa-check mr-2"></i> Message Sent!';
                    submitBtn.classList.remove('from-primary', 'to-secondary');
                    submitBtn.classList.add('bg-green-500', 'hover:bg-green-600');
                    
                    setTimeout(() => {
                        alert("Thank you for your message! Our cake specialist will contact you within 2 hours to discuss your order.");
                        contactForm.reset();
                        submitBtn.innerHTML = originalText;
                        submitBtn.classList.remove('bg-green-500', 'hover:bg-green-600');
                        submitBtn.classList.add('from-primary', 'to-secondary');
                    }, 1000);
                });
            }

            // Newsletter form submission
            const newsletterForm = document.querySelector("section.bg-cake-brown form");
            if (newsletterForm) {
                newsletterForm.addEventListener("submit", function(e) {
                    e.preventDefault();
                    const email = newsletterForm.querySelector("input[type='email']");
                    const button = newsletterForm.querySelector("button[type='submit']");
                    const originalText = button.innerHTML;
                    
                    if (email.value) {
                        button.innerHTML = '<i class="fas fa-check mr-2"></i> Subscribed!';
                        button.classList.remove('from-cake-gold', 'to-yellow-400');
                        button.classList.add('bg-green-500', 'hover:bg-green-600');
                        
                        setTimeout(() => {
                            alert("Thank you for subscribing! You'll receive 15% off your first order in your welcome email.");
                            email.value = "";
                            button.innerHTML = originalText;
                            button.classList.remove('bg-green-500', 'hover:bg-green-600');
                            button.classList.add('from-cake-gold', 'to-yellow-400');
                        }, 1000);
                    }
                });
            }

            // Close mobile menu when clicking outside
            document.addEventListener("click", function(event) {
                if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
                    if (!mobileMenu.contains(event.target) && !mobileMenuButton.contains(event.target)) {
                        mobileMenu.classList.add("hidden");
                        const icon = mobileMenuButton.querySelector("i");
                        icon.className = "fas fa-bars text-2xl";
                    }
                }
                
                // Close cart when clicking outside
                if (!cartModal.classList.contains('hidden')) {
                    if (!cartModal.querySelector('.fixed.right-0').contains(event.target) && 
                        !event.target.closest('.fa-shopping-cart')) {
                        closeCart();
                    }
                }
            });

            // Add hover effects to all buttons
            document.querySelectorAll('button').forEach(button => {
                button.addEventListener('mouseenter', function() {
                    this.classList.add('hover-lift');
                });
                button.addEventListener('mouseleave', function() {
                    this.classList.remove('hover-lift');
                });
            });
        }

        // Setup smooth scrolling
        function setupSmoothScrolling() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener("click", function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute("href");
                    if (targetId === "#") return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        // Close mobile menu if open
                        if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
                            mobileMenu.classList.add("hidden");
                            const icon = mobileMenuButton.querySelector("i");
                            icon.className = "fas fa-bars text-2xl";
                        }
                        
                        window.scrollTo({
                            top: targetElement.offsetTop - 100,
                            behavior: "smooth"
                        });
                    }
                });
            });
        }

        // Setup scroll animations
        function setupScrollAnimations() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Observe all sections
            document.querySelectorAll('section').forEach(section => {
                observer.observe(section);
            });
        }

        // Cookie functions
        function acceptCookies() {
            localStorage.setItem("cookiesAccepted", "true");
            cookieConsent.classList.add("hidden");
            showNotification("Cookie preferences saved!");
        }

        function declineCookies() {
            localStorage.setItem("cookiesAccepted", "false");
            cookieConsent.classList.add("hidden");
            showNotification("Cookie preferences saved!");
        }

        // Show notification
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.className = 'fixed bottom-24 right-6 bg-cake-brown text-white p-4 rounded-xl shadow-xl z-50 animate-slide-up';
            notification.innerHTML = `
                <div class="flex items-center">
                    <i class="fas fa-check-circle text-cake-gold mr-3 text-xl"></i>
                    <span>${message}</span>
                </div>
            `;
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.classList.add('opacity-0', 'transition-opacity', 'duration-300');
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }

        function scrollToCakes() {
            window.scrollTo({
                top: document.getElementById("cakes").offsetTop - 100,
                behavior: "smooth"
            });
        }

        function viewAllCakes() {
            // In a real app, this would load more cakes
            const currentCakes = document.querySelectorAll('#cakesContainer .cake-card').length;
            if (currentCakes === cakes.length) {
                // Show more cakes
                const moreCakes = allCakes.slice(cakes.length, cakes.length + 4);
                moreCakes.forEach(cake => {
                    const cakeCard = document.createElement("div");
                    cakeCard.className = "cake-card bg-white rounded-3xl overflow-hidden shadow-xl transition-all duration-300 border border-gray-100";
                    
                    cakeCard.innerHTML = `
                        <div class="relative overflow-hidden">
                            <img 
                                src="${cake.image}" 
                                alt="${cake.name}" 
                                class="w-full h-64 object-cover transition-transform duration-500"
                                loading="lazy"
                            >
                            <div class="absolute top-4 right-4 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                                ${cake.category}
                            </div>
                            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                                <div class="flex items-center text-white">
                                    ${generateStars(cake.rating)}
                                    <span class="ml-2 text-sm font-semibold">${cake.rating}</span>
                                </div>
                            </div>
                        </div>
                        <div class="p-6">
                            <div class="flex justify-between items-start mb-3">
                                <h3 class="text-xl font-bold text-gray-800">${cake.name}</h3>
                                <span class="text-2xl font-bold gradient-text">${cake.price}</span>
                            </div>
                            <p class="text-gray-600 mb-6 leading-relaxed">${cake.description}</p>
                            <div class="flex items-center justify-between">
                                <span class="text-sm text-gray-500"><i class="fas fa-clock mr-1"></i> 48h advance order</span>
                                <button class="bg-gradient-to-r from-cake-pink to-primary text-white px-5 py-2 rounded-full font-semibold hover:shadow-lg transition-all hover-lift" onclick="addToCart(${cake.id})">
                                    <i class="fas fa-plus mr-2"></i> Add to Cart
                                </button>
                            </div>
                        </div>
                    `;
                    
                    cakesContainer.appendChild(cakeCard);
                });
                
                // Update button text
                const viewAllBtn = document.querySelector('button:contains("View All")');
