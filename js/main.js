// Aequorix - Enhanced JavaScript with Futuristic Features

// Loading Screen Management
class LoadingScreen {
    constructor() {
        this.loadingElement = document.getElementById("loading-screen");
        this.progressBar = document.querySelector(".progress-bar");
        this.loadingMessage = document.querySelector(".typing-text");
        this.messages = [
            "Initializing Operating System for Honour...",
            "Connecting to blockchain network...",
            "Verifying trust protocols...",
            "Loading secure environment...",
            "System ready!",
        ];
        this.currentMessageIndex = 0;
        this.isComplete = false;

        // Store instance globally for external access
        LoadingScreen.instance = this;
    }

    static getInstance() {
        return LoadingScreen.instance;
    }

    start() {
        if (!this.loadingElement) return;

        // Start progress animation
        this.animateProgress();

        // Start message cycling
        this.cycleMessages();

        // Auto-complete after 4 seconds
        setTimeout(() => {
            this.complete();
        }, 4000);
    }

    animateProgress() {
        if (!this.progressBar) return;

        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
            }
            this.progressBar.style.width = progress + "%";
        }, 200);
    }

    cycleMessages() {
        if (!this.loadingMessage) return;

        const interval = setInterval(() => {
            if (this.isComplete) {
                clearInterval(interval);
                return;
            }

            this.currentMessageIndex = (this.currentMessageIndex + 1) % this.messages.length;
            this.loadingMessage.textContent = this.messages[this.currentMessageIndex];
        }, 800);
    }

    complete() {
        if (!this.loadingElement || this.isComplete) return;

        this.isComplete = true;
        this.loadingElement.classList.add("fade-out");

        // Remove loading screen after fade out
        setTimeout(() => {
            this.loadingElement.style.display = "none";
            document.body.style.overflow = "auto";

            // Trigger page animations
            this.triggerPageAnimations();
        }, 800);
    }

    triggerPageAnimations() {
        // Add animation classes to elements
        const animatedElements = document.querySelectorAll(".fade-in-up, .fade-in-left, .fade-in-right, .fade-in-delay-1, .fade-in-delay-2");
        animatedElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.opacity = "1";
                element.style.transform = "translateY(0) translateX(0)";
            }, index * 100);
        });

        // Start counter animations
        this.startCounterAnimations();
    }

    startCounterAnimations() {
        const counters = document.querySelectorAll(".counter-animation");
        counters.forEach((counter) => {
            const target = parseFloat(counter.dataset.target);
            const numberElement = counter.querySelector(".stat-number");
            if (!numberElement) return;

            let current = 0;
            const increment = target / 100;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }

                // Format number display
                if (target >= 1000) {
                    numberElement.textContent = Math.floor(current).toLocaleString();
                } else {
                    numberElement.textContent = current.toFixed(1);
                }
            }, 20);
        });
    }
}

// Enhanced Interactions
class EnhancedInteractions {
    constructor() {
        this.init();
    }

    init() {
        this.setupSmoothScrolling();
        this.setupHoverEffects();
        this.setupIntersectionObserver();
    }

    setupSmoothScrolling() {
        // Smooth scrolling for anchor links
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach((link) => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute("href"));
                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                    });
                }
            });
        });
    }

    setupHoverEffects() {
        // Enhanced hover effects for cards
        const cards = document.querySelectorAll(".feature-card, .trust-card, .monitor-card, .stat-card");
        cards.forEach((card) => {
            card.addEventListener("mouseenter", function () {
                const glow = this.querySelector(".card-glow");
                if (glow) {
                    glow.style.opacity = "0.3";
                }
                this.style.transform = "translateY(-8px)";
            });

            card.addEventListener("mouseleave", function () {
                const glow = this.querySelector(".card-glow");
                if (glow) {
                    glow.style.opacity = "0";
                }
                this.style.transform = "translateY(0)";
            });
        });

        // Enhanced CTA button effects
        const ctaButtons = document.querySelectorAll(".cta-button");
        ctaButtons.forEach((button) => {
            button.addEventListener("mouseenter", function () {
                this.style.transform = "translateY(-3px) scale(1.05)";
                this.style.boxShadow = "var(--glow-intense)";
            });

            button.addEventListener("mouseleave", function () {
                this.style.transform = "translateY(0) scale(1)";
                this.style.boxShadow = "var(--glow-primary)";
            });
        });

        // Image container hover effects
        const imageContainers = document.querySelectorAll(".image-container");
        imageContainers.forEach((container) => {
            container.addEventListener("mouseenter", function () {
                const glow = this.querySelector(".image-glow");
                const img = this.querySelector("img");
                if (glow) glow.style.opacity = "0.3";
                if (img) img.style.transform = "scale(1.02)";
            });

            container.addEventListener("mouseleave", function () {
                const glow = this.querySelector(".image-glow");
                const img = this.querySelector("img");
                if (glow) glow.style.opacity = "0";
                if (img) img.style.transform = "scale(1)";
            });
        });
    }

    setupIntersectionObserver() {
        // Intersection Observer for staggered animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px",
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const element = entry.target;

                    // Add staggered animation to children
                    if (
                        element.classList.contains("features-grid") ||
                        element.classList.contains("trust-grid") ||
                        element.classList.contains("monitoring-grid")
                    ) {
                        const children = element.children;
                        Array.from(children).forEach((child, index) => {
                            setTimeout(() => {
                                child.style.opacity = "1";
                                child.style.transform = "translateY(0)";
                            }, index * 100);
                        });
                    }

                    observer.unobserve(element);
                }
            });
        }, observerOptions);

        // Observe grid containers
        const gridContainers = document.querySelectorAll(".features-grid, .trust-grid, .monitoring-grid, .status-grid");
        gridContainers.forEach((container) => {
            observer.observe(container);
        });
    }
}

// Typing Effect for Dynamic Text
class TypingEffect {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.start();
    }

    start() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];

        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.speed;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500; // Pause before next text
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Console Art and Messages
function displayConsoleArt() {
    const styles = {
        title: "color: #00ff88; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px #00ff88;",
        subtitle: "color: #ffffff; font-size: 14px;",
        ascii: "color: #00ff88; font-family: monospace; font-size: 12px;",
    };

    console.log("%c╔══════════════════════════════════════╗", styles.ascii);
    console.log("%c║            AEQUORIX v2.0             ║", styles.ascii);
    console.log("%c║     The Operating System for Honour  ║", styles.ascii);
    console.log("%c╚══════════════════════════════════════╝", styles.ascii);
    console.log("%cAequorix - Enhanced Edition", styles.title);
    console.log("%cBuilding trust in the digital age with futuristic design", styles.subtitle);
    console.log("%cSystem Status: ✅ All systems operational", styles.subtitle);
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.startTime = performance.now();
        this.init();
    }

    init() {
        window.addEventListener("load", () => {
            const loadTime = performance.now() - this.startTime;
            console.log(`%cPage loaded in ${loadTime.toFixed(2)}ms`, "color: #00ff88;");

            // Завершити роботу LoadingScreen, якщо є
            setTimeout(() => {
                const loadingScreenInstance = LoadingScreen.getInstance();
                if (loadingScreenInstance) {
                    loadingScreenInstance.complete();
                }
            }, 500);
        });

        this.optimizeAnimations();
    }

    optimizeAnimations() {
        if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
            document.documentElement.style.setProperty("--transition-medium", "0.1s ease");
            document.documentElement.style.setProperty("--transition-slow", "0.2s ease");
        }
    }
}

// Main Application Initialization
document.addEventListener("DOMContentLoaded", function () {
    // Initialize loading screen
    const loadingScreen = new LoadingScreen();
    loadingScreen.start();

    window.addEventListener("load", () => {
        document.body.style.overflow = "auto";
    });

    // Initialize enhanced interactions
    const interactions = new EnhancedInteractions();

    // Initialize performance monitor
    const perfMonitor = new PerformanceMonitor();

    // Display console art
    displayConsoleArt();

    // Initialize typing effects for dynamic elements
    const typingElements = document.querySelectorAll(".typing-effect");
    typingElements.forEach((element) => {
        const texts = [element.textContent];
        new TypingEffect(element, texts);
    });

    // Add random sparkle effects
    setInterval(() => {
        createSparkle();
    }, 2000);

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
        // Ctrl/Cmd + Shift + T for trust score
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "T") {
            window.location.href = "trustscore.html";
        }
        // Ctrl/Cmd + Shift + S for services
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "S") {
            window.location.href = "services.html";
        }
        // Ctrl/Cmd + Shift + W for watch
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "W") {
            window.location.href = "watch.html";
        }
    });
});

// Sparkle Effect
function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.style.position = "fixed";
    sparkle.style.width = "4px";
    sparkle.style.height = "4px";
    sparkle.style.background = "var(--primary-green)";
    sparkle.style.borderRadius = "50%";
    sparkle.style.pointerEvents = "none";
    sparkle.style.zIndex = "9999";
    sparkle.style.boxShadow = "0 0 10px var(--primary-green)";

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";

    document.body.appendChild(sparkle);

    // Animate sparkle
    sparkle.animate(
        [
            { opacity: 0, transform: "scale(0)" },
            { opacity: 1, transform: "scale(1)" },
            { opacity: 0, transform: "scale(0)" },
        ],
        {
            duration: 1500,
            easing: "ease-in-out",
        }
    ).onfinish = () => {
        sparkle.remove();
    };
}

// Error Handling
window.addEventListener("error", (e) => {
    console.error("%cAequorix Error:", "color: #ff4444; font-weight: bold;", e.error);
});

// Service Worker Registration (for future PWA features)
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        // Future PWA implementation
        console.log("%cService Worker support detected", "color: #00ff88;");
    });
}

// Enhanced Image Interaction Handler
class ImageInteractionManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupImagePreloading();
        this.setupImageErrorHandling();
        this.setupImageLazyLoading();
        this.setupImageClickHandlers();
    }

    setupImagePreloading() {
        // Preload critical images
        const criticalImages = ["images/logo.png", "images/SteveSomali.PNG", "images/aequorixaccessbadge.PNG"];

        criticalImages.forEach((src) => {
            const img = new Image();
            img.src = src;
        });
    }

    setupImageErrorHandling() {
        const images = document.querySelectorAll("img");
        images.forEach((img) => {
            img.addEventListener("error", (e) => {
                console.warn(`Failed to load image: ${e.target.src}`);
                e.target.style.display = "none";
            });
        });
    }

    setupImageLazyLoading() {
        if ("IntersectionObserver" in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute("data-src");
                        }
                        img.classList.add("loaded");
                        observer.unobserve(img);
                    }
                });
            });

            document.querySelectorAll("img[data-src]").forEach((img) => {
                imageObserver.observe(img);
            });
        }
    }

    setupImageClickHandlers() {
        // Enhanced click handling for interactive images
        document.querySelectorAll(".interactive-image img").forEach((img) => {
            img.addEventListener("click", (e) => {
                // Add click animation
                e.target.style.transform = "scale(0.95)";
                setTimeout(() => {
                    e.target.style.transform = "";
                }, 150);
            });
        });
    }
}

// Enhanced Navigation
class NavigationEnhancer {
    constructor() {
        this.init();
    }

    init() {
        this.setupActiveNavigation();
        this.setupMobileNavigation();
    }

    setupActiveNavigation() {
        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        document.querySelectorAll(".nav-link").forEach((link) => {
            if (link.getAttribute("href") === currentPage) {
                link.classList.add("active");
                link.style.color = "var(--primary-green)";
                link.style.borderBottom = "2px solid var(--primary-green)";
            }
        });
    }

    setupMobileNavigation() {
        // Add mobile menu toggle if needed
        const navMenu = document.querySelector(".nav-menu");
        if (navMenu && window.innerWidth <= 768) {
            navMenu.style.flexDirection = "column";
            navMenu.style.gap = "1rem";
        }
    }
}

// Accessibility Enhancements
class AccessibilityEnhancer {
    constructor() {
        this.init();
    }

    init() {
        this.setupKeyboardNavigation();
        this.setupFocusManagement();
        this.setupARIALabels();
    }

    setupKeyboardNavigation() {
        document.addEventListener("keydown", (e) => {
            if (e.key === "Tab") {
                document.body.classList.add("keyboard-navigation");
            }
        });

        document.addEventListener("mousedown", () => {
            document.body.classList.remove("keyboard-navigation");
        });
    }

    setupFocusManagement() {
        // Ensure interactive elements are focusable
        document.querySelectorAll(".interactive-image img").forEach((img) => {
            img.setAttribute("tabindex", "0");
            img.setAttribute("role", "button");
        });
    }

    setupARIALabels() {
        // Add ARIA labels for better accessibility
        document.querySelectorAll(".watermark-top-right").forEach((watermark) => {
            watermark.setAttribute("aria-label", "Aequorix watermark");
            watermark.setAttribute("role", "img");
        });
    }
}

// Error Handler
class ErrorHandler {
    constructor() {
        this.init();
    }

    init() {
        this.setupGlobalErrorHandling();
        this.setupResourceErrorHandling();
    }

    setupGlobalErrorHandling() {
        window.addEventListener("error", (e) => {
            console.error("Global error:", e.error);
            // Graceful degradation
            this.fallbackMode();
        });
    }

    setupResourceErrorHandling() {
        window.addEventListener("unhandledrejection", (e) => {
            console.error("Unhandled promise rejection:", e.reason);
            e.preventDefault();
        });
    }

    fallbackMode() {
        // Disable complex animations if errors occur
        document.documentElement.style.setProperty("--transition-medium", "0s");
        document.documentElement.style.setProperty("--transition-slow", "0s");
    }
}

// Initialize all enhancements
document.addEventListener("DOMContentLoaded", () => {
    try {
        new ImageInteractionManager();
        new PerformanceMonitor();
        new NavigationEnhancer();
        new AccessibilityEnhancer();
        new ErrorHandler();

        console.log("Aequorix website enhancements loaded successfully");
    } catch (error) {
        console.error("Error initializing enhancements:", error);
    }
});

// Mobile Menu Toggle Functionality
class MobileMenuToggle {
    constructor() {
        this.navMenu = document.querySelector(".nav-menu");
        this.leftLogo = document.querySelector(".watermark-top-left");
        this.rightLogo = document.querySelector(".watermark-top-right");
        this.isMenuVisible = false;
        this.init();
    }

    init() {
        // Only initialize on mobile devices
        if (window.innerWidth <= 768) {
            this.setupEventListeners();
            this.hideMenuByDefault();
        }

        // Re-initialize on window resize
        window.addEventListener("resize", () => {
            if (window.innerWidth <= 768) {
                this.setupEventListeners();
                if (!this.isMenuVisible) {
                    this.hideMenuByDefault();
                }
            } else {
                this.showMenuForDesktop();
                this.removeEventListeners();
            }
        });
    }

    setupEventListeners() {
        if (this.leftLogo) {
            this.leftLogo.addEventListener("click", this.toggleMenu.bind(this));
            this.leftLogo.addEventListener("touchstart", this.handleTouchStart.bind(this));
            this.leftLogo.addEventListener("keydown", this.handleKeyDown.bind(this));
        }

        if (this.rightLogo) {
            this.rightLogo.addEventListener("click", this.toggleMenu.bind(this));
            this.rightLogo.addEventListener("touchstart", this.handleTouchStart.bind(this));
            this.rightLogo.addEventListener("keydown", this.handleKeyDown.bind(this));
        }
    }

    removeEventListeners() {
        if (this.leftLogo) {
            this.leftLogo.removeEventListener("click", this.toggleMenu.bind(this));
            this.leftLogo.removeEventListener("touchstart", this.handleTouchStart.bind(this));
            this.leftLogo.removeEventListener("keydown", this.handleKeyDown.bind(this));
        }

        if (this.rightLogo) {
            this.rightLogo.removeEventListener("click", this.toggleMenu.bind(this));
            this.rightLogo.removeEventListener("touchstart", this.handleTouchStart.bind(this));
            this.rightLogo.removeEventListener("keydown", this.handleKeyDown.bind(this));
        }
    }

    handleKeyDown(e) {
        // Handle Enter and Space key presses for accessibility
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.toggleMenu(e);
        }
        // Handle Escape key to close menu
        if (e.key === "Escape" && this.isMenuVisible) {
            this.hideMenu();
        }
    }

    handleTouchStart(e) {
        // Prevent default touch behavior to avoid conflicts
        // e.preventDefault();
    }

    toggleMenu(e) {
        e.preventDefault();
        e.stopPropagation();

        if (!this.navMenu) return;

        if (this.isMenuVisible) {
            this.hideMenu();
        } else {
            this.showMenu();
        }
    }

    showMenu() {
        if (!this.navMenu) return;

        this.navMenu.classList.add("show");
        this.isMenuVisible = true;

        // Add menu-visible class to main content for proper spacing
        const mainContent = document.querySelector(".main-content");
        if (mainContent) {
            mainContent.classList.add("menu-visible");
        }

        // Add visual feedback to logos
        this.addActiveState();

        // Auto-hide menu after 5 seconds of inactivity
        this.autoHideTimer = setTimeout(() => {
            this.hideMenu();
        }, 5000);
    }

    hideMenu() {
        if (!this.navMenu) return;

        this.navMenu.classList.remove("show");
        this.isMenuVisible = false;

        // Remove menu-visible class from main content
        const mainContent = document.querySelector(".main-content");
        if (mainContent) {
            mainContent.classList.remove("menu-visible");
        }

        // Remove visual feedback from logos
        this.removeActiveState();

        // Clear auto-hide timer
        if (this.autoHideTimer) {
            clearTimeout(this.autoHideTimer);
        }
    }

    hideMenuByDefault() {
        if (!this.navMenu) return;

        this.navMenu.classList.remove("show");
        this.isMenuVisible = false;
    }

    showMenuForDesktop() {
        if (!this.navMenu) return;

        // Remove mobile-specific classes and show menu for desktop
        this.navMenu.classList.remove("show");
        this.navMenu.style.opacity = "";
        this.navMenu.style.transform = "";
        this.navMenu.style.visibility = "";
        this.navMenu.style.maxHeight = "";
        this.isMenuVisible = false;
    }

    addActiveState() {
        if (this.leftLogo) {
            this.leftLogo.style.opacity = "1";
            this.leftLogo.style.transform = "scale(1.1)";
        }
        if (this.rightLogo) {
            this.rightLogo.style.opacity = "1";
            this.rightLogo.style.transform = "scale(1.1)";
        }
    }

    removeActiveState() {
        if (this.leftLogo) {
            this.leftLogo.style.opacity = "";
            this.leftLogo.style.transform = "";
        }
        if (this.rightLogo) {
            this.rightLogo.style.opacity = "";
            this.rightLogo.style.transform = "";
        }
    }
}

// Initialize mobile menu toggle when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    // Add mobile menu toggle to existing initialization
    const mobileMenuToggle = new MobileMenuToggle();

    // Store instance globally for debugging
    window.mobileMenuToggle = mobileMenuToggle;
});

// Handle clicks outside menu to close it
document.addEventListener("click", (e) => {
    const mobileMenuToggle = window.mobileMenuToggle;
    if (mobileMenuToggle && mobileMenuToggle.isMenuVisible) {
        const isClickOnLogo = e.target.closest(".watermark-top-left") || e.target.closest(".watermark-top-right");
        const isClickOnMenu = e.target.closest(".nav-menu");

        if (!isClickOnLogo && !isClickOnMenu) {
            mobileMenuToggle.hideMenu();
        }
    }
});

// TrustScore API Integration
class TrustScoreAPI {
    constructor() {
        // Connect directly to live Aegis backend on Render
        this.baseURL = "https://aequorix-aegis.onrender.com";

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupFormValidation();
    }

    setupEventListeners() {
        // Search button click
        const searchButton = document.getElementById("searchButton");
        if (searchButton) {
            searchButton.addEventListener("click", () => this.handleSearch());
        }

        // Enter key in input field
        const tenantIdInput = document.getElementById("tenantIdInput");
        if (tenantIdInput) {
            tenantIdInput.addEventListener("keypress", (e) => {
                if (e.key === "Enter") {
                    this.handleSearch();
                }
            });
        }

        // Quick test buttons
        const quickTestButtons = document.querySelectorAll(".quick-test-btn");
        quickTestButtons.forEach((button) => {
            button.addEventListener("click", (e) => {
                const tenantId = e.target.dataset.tenant;
                this.searchTrustScore(tenantId);
            });
        });

        // Retry button
        const retryButton = document.getElementById("retryButton");
        if (retryButton) {
            retryButton.addEventListener("click", () => this.handleSearch());
        }
    }

    setupFormValidation() {
        const tenantIdInput = document.getElementById("tenantIdInput");
        if (tenantIdInput) {
            tenantIdInput.addEventListener("input", (e) => {
                // Remove any non-alphanumeric characters
                e.target.value = e.target.value.replace(/[^a-zA-Z0-9]/g, "");
            });
        }
    }

    handleSearch() {
        const tenantIdInput = document.getElementById("tenantIdInput");
        if (!tenantIdInput) return;

        const tenantId = tenantIdInput.value.trim();
        if (!tenantId) {
            this.showError("Please enter a tenant ID");
            return;
        }

        if (tenantId.length < 3) {
            this.showError("Tenant ID must be at least 3 characters long");
            return;
        }

        this.searchTrustScore(tenantId);
    }

    async searchTrustScore(tenantId) {
        this.showLoading(true);
        this.hideError();
        this.hideResults();

        try {
            // Try to fetch from live Aegis backend first
            const response = await fetch(`${this.baseURL}/api/trustscore/${tenantId}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                mode: 'cors'
            });

            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error(`Tenant ID "${tenantId}" not found in the system`);
                } else {
                    throw new Error(`Server error: ${response.status}`);
                }
            }

            const data = await response.json();
            this.displayResults(data);
        } catch (error) {
            console.warn("Live API unavailable, using demo data:", error.message);
            
            // Fallback to demo data that matches Aegis backend format
            const demoData = this.getDemoData(tenantId);
            if (demoData) {
                // Simulate API delay for realistic experience
                setTimeout(() => {
                    this.displayResults(demoData);
                    this.showLoading(false);
                }, 800);
                return;
            } else {
                throw new Error(`Tenant ID "${tenantId}" not found in the system`);
            }
        } finally {
            if (!this.getDemoData(tenantId)) {
                this.showLoading(false);
            }
        }
    }

    getDemoData(tenantId) {
        const demoDatabase = {
            'abc123': {
                tenantId: 'abc123',
                trustScore: 82,
                verified: true,
                scoreColor: 'green',
                history: [
                    { date: '2025-07-07', event: 'Identity verified' },
                    { date: '2025-07-01', event: 'No outstanding complaints' },
                    { date: '2025-06-28', event: 'Payment history verified' },
                    { date: '2025-06-25', event: 'Reference check completed' }
                ],
                details: {
                    identityVerified: true,
                    paymentHistory: 'Excellent',
                    references: 3,
                    complaints: 0,
                    lastUpdated: '2025-07-07T10:30:00Z'
                },
                timestamp: new Date().toISOString()
            },
            'def456': {
                tenantId: 'def456',
                trustScore: 67,
                verified: true,
                scoreColor: 'orange',
                history: [
                    { date: '2025-07-06', event: 'Identity verified' },
                    { date: '2025-07-02', event: 'Minor payment delay noted' },
                    { date: '2025-06-30', event: 'Reference check completed' }
                ],
                details: {
                    identityVerified: true,
                    paymentHistory: 'Good',
                    references: 2,
                    complaints: 1,
                    lastUpdated: '2025-07-06T14:20:00Z'
                },
                timestamp: new Date().toISOString()
            },
            'ghi789': {
                tenantId: 'ghi789',
                trustScore: 45,
                verified: false,
                scoreColor: 'red',
                history: [
                    { date: '2025-07-05', event: 'Identity verification pending' },
                    { date: '2025-07-03', event: 'Multiple payment delays' },
                    { date: '2025-06-29', event: 'Complaint filed' }
                ],
                details: {
                    identityVerified: false,
                    paymentHistory: 'Poor',
                    references: 0,
                    complaints: 2,
                    lastUpdated: '2025-07-05T09:15:00Z'
                },
                timestamp: new Date().toISOString()
            }
        };

        return demoDatabase[tenantId] || null;
    }

    displayResults(data) {
        // Update score circle
        const scoreValue = document.getElementById("scoreValue");
        const statusBadge = document.getElementById("statusBadge");
        const statusText = document.getElementById("statusText");
        const displayTenantId = document.getElementById("displayTenantId");

        if (scoreValue) scoreValue.textContent = data.trustScore;
        if (displayTenantId) displayTenantId.textContent = data.tenantId;

        // Update status badge
        if (statusBadge && statusText) {
            statusText.textContent = data.verified ? "VERIFIED" : "UNVERIFIED";
            statusBadge.className = `status-badge ${data.scoreColor}`;
        }

        // Update score circle color
        if (scoreValue) {
            const scoreCircle = scoreValue.closest(".score-circle");
            if (scoreCircle) {
                scoreCircle.className = `score-circle ${data.scoreColor}`;
            }
        }

        // Update details
        if (data.details) {
            this.updateDetailValue("identityVerified", data.details.identityVerified ? "Yes" : "No");
            this.updateDetailValue("paymentHistory", data.details.paymentHistory);
            this.updateDetailValue("references", data.details.references);
            this.updateDetailValue("complaints", data.details.complaints);
            this.updateDetailValue("lastUpdated", this.formatDate(data.details.lastUpdated));
        }

        // Update history timeline
        this.displayHistory(data.history);

        // Show results section
        this.showResults();
    }

    updateDetailValue(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = value;
        }
    }

    displayHistory(history) {
        const historyTimeline = document.getElementById("historyTimeline");
        if (!historyTimeline || !history) return;

        historyTimeline.innerHTML = "";

        history.forEach((item, index) => {
            const historyItem = document.createElement("div");
            historyItem.className = "history-item";
            historyItem.innerHTML = `
                <div class="history-date">${this.formatDate(item.date)}</div>
                <div class="history-event">${item.event}</div>
            `;

            // Add animation delay
            historyItem.style.animationDelay = `${index * 0.1}s`;
            historyTimeline.appendChild(historyItem);
        });
    }

    formatDate(dateString) {
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
            });
        } catch (error) {
            return dateString;
        }
    }

    showLoading(show) {
        const searchButton = document.getElementById("searchButton");
        if (!searchButton) return;

        const buttonText = searchButton.querySelector(".button-text");
        const buttonLoader = searchButton.querySelector(".button-loader");

        if (show) {
            if (buttonText) buttonText.style.display = "none";
            if (buttonLoader) buttonLoader.style.display = "inline-block";
            searchButton.disabled = true;
        } else {
            if (buttonText) buttonText.style.display = "inline";
            if (buttonLoader) buttonLoader.style.display = "none";
            searchButton.disabled = false;
        }
    }

    showResults() {
        const resultsSection = document.getElementById("resultsSection");
        if (resultsSection) {
            resultsSection.style.display = "block";
            resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    hideResults() {
        const resultsSection = document.getElementById("resultsSection");
        if (resultsSection) {
            resultsSection.style.display = "none";
        }
    }

    showError(message) {
        const errorSection = document.getElementById("errorSection");
        const errorMessage = document.getElementById("errorMessage");

        if (errorMessage) errorMessage.textContent = message;
        if (errorSection) {
            errorSection.style.display = "block";
            errorSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    hideError() {
        const errorSection = document.getElementById("errorSection");
        if (errorSection) {
            errorSection.style.display = "none";
        }
    }
}

// Initialize TrustScore API when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    // Only initialize on trustscore page
    if (window.location.pathname.includes("trustscore") || document.getElementById("tenantIdInput")) {
        const trustScoreAPI = new TrustScoreAPI();

        // Store instance globally for debugging
        window.trustScoreAPI = trustScoreAPI;

        console.log("TrustScore API integration loaded successfully");
    }
});

// API Health Check (for debugging)
async function checkAPIHealth() {
    try {
        const response = await fetch("https://aequorix-aegis.onrender.com/api/health");

        const data = await response.json();
        console.log("API Health Check:", data);
        return data;
    } catch (error) {
        console.error("API Health Check Failed:", error);
        return null;
    }
}

// Expose health check function globally
window.checkAPIHealth = checkAPIHealth;
