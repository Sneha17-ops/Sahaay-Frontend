export default `
    <!-- Hero Section -->
    <div class=\"relative min-h-screen flex items-center\">
        <div class=\"absolute inset-0 z-0\">
            <img src=\"assets\images\Gemini_Generated_Image_vvgw8svvgw8svvgw.png\" alt=\"Emergency Response Team\" class=\"w-full h-full object-cover\">
            <div class=\"absolute inset-0 hero-gradient\"></div>
        </div>
        
        <div class=\"container mx-auto px-6 relative z-10\">
            <nav class=\"flex justify-between items-center py-6\">
                <div class=\"flex items-center\">
                    <img src=\"assets\images\3D Sahaay logo with shield emblem.png\" alt=\"SAHAAY Logo\" class=\"h-12 mr-2\">
                    <span class=\"text-3xl font-bold text-white\">SAHAAY</span>
                </div>
                <div class=\"hidden md:flex space-x-10\">
                    <a href=\"#features\" class=\"text-gray-300 hover:text-white transition-colors\">Features</a>
                    <a href=\"#about\" class=\"text-gray-300 hover:text-white transition-colors\">About</a>
                    <a href=\"#contact\" class=\"text-gray-300 hover:text-white transition-colors\">Contact</a>
                </div>
                <div class=\"flex space-x-4\">
                    <a href=\"index.html\" class=\"px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-all\">Login</a>
                    <a href=\"register.html\" class=\"px-6 py-2 rounded-lg border border-white text-white hover:bg-white hover:text-blue-900 transition-all\">Register</a>
                </div>
            </nav>
            
            <div class=\"flex flex-col md:flex-row items-center justify-between mt-20 mb-32\">
                <div class=\"md:w-1/2 mb-10 md:mb-0\">
                    <h1 class=\"text-4xl md:text-6xl font-bold text-white leading-tight mb-6\">
                        Coordinating <span class=\"text-blue-400\">Emergency Response</span> Agencies
                    </h1>
                    <p class=\"text-xl text-gray-300 mb-8\">
                        A unified platform for emergency response coordination, resource management, and agency networking.
                    </p>
                    <div class=\"flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4\">
                        <a href=\"index.html\" class=\"btn-glow px-8 py-4 rounded-lg bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center font-medium hover:from-blue-700 hover:to-blue-900 transition-all\">
                            Get Started
                        </a>
                        <a href=\"#features\" class=\"px-8 py-4 rounded-lg border border-gray-400 text-white text-center font-medium hover:bg-white hover:text-blue-900 transition-all\">
                            Learn More
                        </a>
                    </div>
                </div>
                <div class=\"md:w-1/2 flex justify-center\">
                    <div class=\"glass-card rounded-xl p-1 w-full max-w-md\">
                        <img src=\"assets/images/illustration-search-SAHAAY-through-building-rubble-after_756405-39693.avif\" alt=\"Emergency Response Dashboard\" class=\"rounded-lg w-full\">
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Features Section -->
    <div id=\"features\" class=\"py-20 bg-gray-900\">
        <div class=\"container mx-auto px-6\">
            <div class=\"text-center mb-16\">
                <h2 class=\"text-4xl font-bold text-white mb-4\">Key Features</h2>
                <p class=\"text-xl text-gray-400 max-w-2xl mx-auto\">
                    Our platform provides essential tools for emergency response coordination and agency management.
                </p>
            </div>
            
            <div class=\"grid grid-cols-1 md:grid-cols-3 gap-10\">
                <!-- Feature 1 -->
                <a href=\"agency-network.html\" class=\"glass-card rounded-xl p-8 transform transition-all hover:scale-105\">
                    <div class=\"feature-icon bg-blue-600 text-white\">
                        <i class=\"fas fa-network-wired text-2xl\"></i>
                    </div>
                    <h3 class=\"text-xl font-semibold text-white mb-3\">Agency Network</h3>
                    <p class=\"text-gray-400\">
                        Connect with other emergency response agencies to coordinate efforts and share resources during critical situations.
                    </p>
                </a>
                
                <!-- Feature 2 -->
                <a href=\"agency-dashboard.html\" class=\"glass-card rounded-xl p-8 transform transition-all hover:scale-105\">
                    <div class=\"feature-icon bg-green-600 text-white\">
                        <i class=\"fas fa-tachometer-alt text-2xl\"></i>
                    </div>
                    <h3 class=\"text-xl font-semibold text-white mb-3\">Agency Dashboard</h3>
                    <p class=\"text-gray-400\">
                        Monitor your agency's status, resources, and activities with a comprehensive dashboard providing real-time insights.
                    </p>
                </a>
                
                <!-- Feature 3 -->
                <a href=\"emergency-coordination.html\" class=\"glass-card rounded-xl p-8 transform transition-all hover:scale-105\">
                    <div class=\"feature-icon bg-red-600 text-white\">
                        <i class=\"fas fa-exclamation-triangle text-2xl\"></i>
                    </div>
                    <h3 class=\"text-xl font-semibold text-white mb-3\">Emergency Coordination</h3>
                    <p class=\"text-gray-400\">
                        Efficiently manage emergency situations with real-time coordination tools, resource allocation, and status tracking.
                    </p>
                </a>
            </div>
        </div>
    </div>
    
    <!-- About Section -->
    <div id=\"about\" class=\"py-20 bg-gray-800\">
        <div class=\"container mx-auto px-6\">
            <div class=\"flex flex-col md:flex-row items-center\">
                <div class=\"md:w-1/2 mb-10 md:mb-0\">
                    <h2 class=\"text-4xl font-bold text-white mb-6\">About SAHAAY</h2>
                    <p class=\"text-xl text-gray-300 mb-6\">
                        SAHAAY is a comprehensive platform designed to facilitate coordination between emergency response agencies during crisis situations.
                    </p>
                    <p class=\"text-gray-400 mb-6\">
                        Our system enables agencies to connect, share resources, and coordinate their efforts efficiently. With real-time updates and a user-friendly interface, SAHAAY helps save lives by improving emergency response times and resource allocation.
                    </p>
                    <div class=\"grid grid-cols-2 gap-6\">
                        <div>
                            <h4 class=\"text-2xl font-bold text-blue-400 mb-2\">10+</h4>
                            <p class=\"text-gray-400\">Agencies Connected</p>
                        </div>
                        <div>
                            <h4 class=\"text-2xl font-bold text-blue-400 mb-2\">50+</h4>
                            <p class=\"text-gray-400\">Emergencies Coordinated</p>
                        </div>
                        <div>
                            <h4 class=\"text-2xl font-bold text-blue-400 mb-2\">24/7</h4>
                            <p class=\"text-gray-400\">Support Available</p>
                        </div>
                        <div>
                            <h4 class=\"text-2xl font-bold text-blue-400 mb-2\">98%</h4>
                            <p class=\"text-gray-400\">Satisfaction Rate</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Testimonial Section -->
    <div class=\"py-20 parallax-bg\">
        <div class=\"container mx-auto px-6\">
            <div class=\"max-w-4xl mx-auto glass-card rounded-xl p-10 text-center\">
                <i class=\"fas fa-quote-left text-4xl text-blue-400 mb-6\"></i>
                <p class=\"text-2xl text-white mb-8\">
                    \"SAHAAY has transformed how our every department coordinates with other agencies during emergencies. The real-time updates and resource sharing capabilities have significantly improved our response times.\"
                </p>
                <div class=\"flex items-center justify-center\">
                    
                    <div class=\"text-left\">
                        <h4 class=\"text-white font-semibold\">Sneha Singh</h4>
                        <p class=\"text-gray-400\">Team Member, Project SAHAAY</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Image Gallery Section -->
    <div id=\"gallery\" class=\"py-20 bg-gray-800\">
        <div class=\"container mx-auto px-6\">
            <div class=\"text-center mb-16\">
                <h2 class=\"text-4xl font-bold text-white mb-4\">Gallery</h2>
                <p class=\"text-xl text-gray-400 max-w-2xl mx-auto\">
                    View our emergency response operations and training activities.
                </p>
            </div>
            
            <div class=\"flex gap-4 justify-center items-center flex-wrap gallery-container\">
                <img src=\"assets/images/Disaster-Management.jpg\" alt=\"Emergency Response\" class=\"w-64 h-48 object-cover rounded-2xl cursor-pointer hover:scale-110 transition gallery-image\" data-index=\"0\">
                <img src=\"assets/images/flood-story_647_123115045946.avif\" alt=\"SAHAAY Operation\" class=\"w-64 h-48 object-cover rounded-2xl cursor-pointer hover:scale-110 transition gallery-image\" data-index=\"1\">
                <img src=\"assets/images/istockphoto-1356651057-612x612.jpg\" alt=\"Medical Team\" class=\"w-64 h-48 object-cover rounded-2xl cursor-pointer hover:scale-110 transition gallery-image\" data-index=\"2\">
                <img src=\"assets/images/WhatsApp Image 2023-07-16 at 8.05.21 PM.png\" alt=\"Coordination Center\" class=\"w-64 h-48 object-cover rounded-2xl cursor-pointer hover:scale-110 transition gallery-image\" data-index=\"3\">
                <img src=\"assets/images/20uttarakhand.avif\" alt=\"Safety Symbols\" class=\"w-64 h-48 object-cover rounded-2xl cursor-pointer hover:scale-110 transition gallery-image\" data-index=\"4\">
                <img src=\"assets/images/SAHAAY_Uttrakhand_Indian_Army_Troop_ITBP_10.jpg\" alt=\"SAHAAY Team\" class=\"w-64 h-48 object-cover rounded-2xl cursor-pointer hover:scale-110 transition gallery-image\" data-index=\"5\">
                <img src=\"assets/images/Wayanad_landslide_1735463122330_1735463122617.jpg\" alt=\"Emergency Response\" class=\"w-64 h-48 object-cover rounded-2xl cursor-pointer hover:scale-110 transition gallery-image\" data-index=\"6\">
                <img src=\"assets/images/group-firefighters-orange-suits-walk-through-rubble-collapsed-building-searching-survivors_885831-113370.avif\" alt=\"Team Member\" class=\"w-64 h-48 object-cover rounded-2xl cursor-pointer hover:scale-110 transition gallery-image\" data-index=\"7\">
            </div>
            
            <div class=\"mt-8 flex justify-center space-x-4\">
                <button id=\"slideLeftBtn\" class=\"glossy-btn bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-lg\">
                    <i class=\"fas fa-chevron-left mr-2\"></i> Previous
                </button>
                <button id=\"slideRightBtn\" class=\"glossy-btn bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-lg\">
                    Next <i class=\"fas fa-chevron-right ml-2\"></i>
                </button>
            </div>
        </div>
    </div>

    <!-- Testimonials Section -->
    <div id=\"testimonials\" class=\"py-20 bg-transparent\">
        <div class=\"container mx-auto px-6\">
            <div class=\"text-center mb-16\">
                <h2 class=\"text-4xl font-bold text-white mb-4\">Testimonials</h2>
                <p class=\"text-xl text-gray-400 max-w-2xl mx-auto mb-8\">See what our faculty say about SAHAAY!</p>
            </div>
            <div class=\"flex flex-col md:flex-row gap-8 justify-center items-stretch\">
                <div class=\"relative flex-1 glass-card rounded-2xl p-8 flex flex-col items-center justify-center shadow-xl animate-fade-in testimonial-float delay-200 testimonial-glow\">
                    <div class=\"testimonial-blob testimonial-blob1\"></div>
                    <div class=\"testimonial-blob testimonial-blob2\"></div>
                    <div class=\"testimonial-blob testimonial-blob3\"></div>
                    <div class=\"w-20 h-20 rounded-full bg-white/20 border border-white/30 mb-4 overflow-hidden flex items-center justify-center\">
                        <img src=\"assets/images/Screenshot 2025-04-27 022346.png\" alt=\"Sneha Singh\" class=\"w-full h-full object-cover object-top\">
                    </div>
                    <h4 class=\"text-white font-semibold text-xl mb-1 testimonial-gradient-text\">Nikhil Nayak</h4>
                    <p class=\"text-blue-200 font-medium mb-2\">Mentor</p>
                    <p class=\"text-gray-200 text-center mb-4\">“SAHAAY’s backend is robust and secure, making it an excellent platform for demonstrating backend best practices to students.”</p>
                    <div class=\"absolute -top-2 -right-2 w-10 h-10 bg-blue-400/30 rounded-full blur-xl animate-pulse\"></div>
                    <div class=\"absolute -bottom-2 -left-2 w-10 h-10 bg-blue-200/30 rounded-full blur-xl animate-pulse\"></div>
                </div>
            </div>
        </div>
    </div>

    <!-- Image Viewer Modal -->
    <div class=\"flex items-center justify-center bg-black/90 hidden fixed inset-0 z-50\" id=\"imageModal\">
        <div class=\"relative w-full h-full flex items-center justify-center p-4\">
            <img src=\"\" alt=\"\" id=\"modalImage\" class=\"rounded-xl max-h-[90vh] max-w-[90vw] object-contain\">
            <button class=\"absolute right-5 top-5 font-bold bg-white rounded-full w-12 h-12 flex items-center justify-center text-xl hover:bg-gray-200 transition-colors\" id=\"closeModalBtn\">X</button>
            <button class=\"absolute right-5 top-1/2 -translate-y-1/2 font-bold bg-white rounded-full w-12 h-12 flex items-center justify-center text-xl hover:bg-gray-200 transition-colors\" id=\"nextImageBtn\">
                <i class=\"fas fa-chevron-right\"></i>
            </button>
            <button class=\"absolute left-5 top-1/2 -translate-y-1/2 font-bold bg-white rounded-full w-12 h-12 flex items-center justify-center text-xl hover:bg-gray-200 transition-colors\" id=\"prevImageBtn\">
                <i class=\"fas fa-chevron-left\"></i>
            </button>
        </div>
    </div>
    
    <!-- Contact Section -->
    <div id=\"contact\" class=\"py-20 bg-gray-900\">
        <div class=\"container mx-auto px-6\">
            <div class=\"text-center mb-16\">
                <h2 class=\"text-4xl font-bold text-white mb-4\">Contact Us</h2>
                <p class=\"text-xl text-gray-400 max-w-2xl mx-auto\">
                    Have questions about SAHAAY? Get in touch with our team.
                </p>
            </div>
            
            <div class=\"flex flex-col md:flex-row\">
                <div class=\"md:w-1/2 mb-10 md:mb-0 md:pr-10\">
                    <div class=\"glass-card rounded-xl p-8 h-full\">
                        <h3 class=\"text-2xl font-semibold text-white mb-6\">Get In Touch</h3>
                        <div class=\"space-y-6\">
                            <div class=\"flex items-start\">
                                <div class=\"bg-blue-600 rounded-lg p-3 mr-4\">
                                    <i class=\"fas fa-map-marker-alt text-white\"></i>
                                </div>
                                <div>
                                    <h4 class=\"text-white font-medium mb-1\">Address</h4>
                                    <p class=\"text-gray-400\">Lovely Professional University, Punjab, India</p>
                                </div>
                            </div>
                            <div class=\"flex items-start\">
                                <div class=\"bg-blue-600 rounded-lg p-3 mr-4\">
                                    <i class=\"fas fa-envelope text-white\"></i>
                                </div>
                                <div>
                                    <h4 class=\"text-white font-medium mb-1\">Email</h4>
                                    <p class=\"text-gray-400\">ankanbasu1234@gmail.com</p>
                                </div>
                            </div>
                            <div class=\"flex items-start\">
                                <div class=\"bg-blue-600 rounded-lg p-3 mr-4\">
                                    <i class=\"fas fa-phone text-white\"></i>
                                </div>
                                <div>
                                    <h4 class=\"text-white font-medium mb-1\">Phone</h4>
                                    <p class=\"text-gray-400\">6296441903</p>
                                </div>
                            </div>
                            <div class=\"flex items-start\">
                                <div class=\"bg-blue-600 rounded-lg p-3 mr-4\">
                                    <i class=\"fas fa-clock text-white\"></i>
                                </div>
                                <div>
                                    <h4 class=\"text-white font-medium mb-1\">Working Hours</h4>
                                    <p class=\"text-gray-400\">Mon - Fri: 9:00 AM - 5:00 PM</p>
                                </div>
                            </div>
                            <div class=\"flex items-start\">
                                <div class=\"bg-blue-600 rounded-lg p-3 mr-4\">
                                    <i class=\"fas fa-users text-white\"></i>
                                </div>
                                <div>
                                    <h4 class=\"text-white font-medium mb-1\">Support Team</h4>
                                    <p class=\"text-gray-400\">24/7 Dedicated Support</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class=\"md:w-1/2\">
                    <div class=\"glass-card rounded-xl p-8\">
                        <form id=\"contactForm\" method=\"post\" action=\"/api/contact\">

                            <div class=\"mb-6\">
                                <label for=\"name\" class=\"block text-gray-400 mb-2\">Name</label>
                                <input type=\"text\" id=\"name\" name=\"name\" required class=\"w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500\">
                            </div>
                            <div class=\"mb-6\">
                                <label for=\"email\" class=\"block text-gray-400 mb-2\">Email</label>
                                <input type=\"email\" id=\"email\" name=\"email\" required class=\"w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500\">
                            </div>
                            <div class=\"mb-6\">
                                <label for=\"message\" class=\"block text-gray-400 mb-2\">Message</label>
                                <textarea id=\"message\" name=\"message\" rows=\"4\" required class=\"w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500\"></textarea>
                            </div>
                            <button type=\"submit\" class=\"w-full btn-glow px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-blue-800 text-white font-medium hover:from-blue-700 hover:to-blue-900 transition-all\">
                                Send Message
                            </button>
                            <div id=\"formStatus\" class=\"mt-4 text-center hidden\"></div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Footer -->
    <footer class=\"py-10 bg-gray-800 border-t border-gray-700\">
        <div class=\"container mx-auto px-6\">
            <div class=\"flex flex-col md:flex-row justify-between items-center\">
                <div class=\"mb-6 md:mb-0\">
                    <span class=\"text-2xl font-bold text-white\">SAHAAY</span>
                    <p class=\"text-gray-400 mt-2\">Emergency Response Coordination System</p>
                </div>
                <div class=\"flex space-x-6\">
                    <a href=\"https://x.com/AnkanBasu02\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-gray-400 hover:text-white transition-colors\" title=\"Twitter\">
                        <i class=\"fab fa-twitter\"></i>
                    </a>
                    <a href=\"https://www.instagram.com/ank2n10/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-gray-400 hover:text-white transition-colors\" title=\"Instagram\">
                        <i class=\"fab fa-instagram\"></i>
                    </a>
                    <a href=\"https://www.linkedin.com/in/ankan-basu-595152271/\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-gray-400 hover:text-white transition-colors\" title=\"LinkedIn\">
                        <i class=\"fab fa-linkedin-in\"></i>
                    </a>
                </div>
            </div>
            <div class=\"border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center\">
                <p class=\"text-gray-400 mb-4 md:mb-0\"> 2025 SAHAAY. All rights reserved.</p>
                <div class=\"flex space-x-8\">
                    <a href=\"#\" class=\"text-gray-400 hover:text-white transition-colors\">Privacy Policy</a>
                    <a href=\"#\" class=\"text-gray-400 hover:text-white transition-colors\">Terms of Service</a>
                    <a href=\"#\" class=\"text-gray-400 hover:text-white transition-colors\">Cookie Policy</a>
                </div>
            </div>
        </div>
    </footer>

    <div class=\"chat-widget\">
        <button class=\"chat-button\" aria-label=\"Open chat support\" title=\"Chat with us\">
            <i class=\"fas fa-robot text-white text-2xl\"></i>
        </button>
        <div class=\"chat-container hidden\">
            <div class=\"chat-header\">
                <div class=\"flex items-center\">
                    <i class=\"fas fa-robot text-blue-400 text-xl mr-2\"></i>
                    <h3 class=\"text-xl font-bold text-white\">SAHAAY AI Assistant</h3>
                </div>
                <button class=\"text-white hover:text-gray-400 transition-colors\" onclick=\"closeChat()\" aria-label=\"Close chat\" title=\"Close chat\">
                    <i class=\"fas fa-times\"></i>
                </button>
            </div>
            <div class=\"chat-messages\">
                <div class=\"bot-message\">
                    <p>Hello! I'm your SAHAAY assistant created by Ankan, How can I help you learn about our emergency coordination platform?</p>
                </div>
            </div>
            <div class=\"chat-input\">
                <input type=\"text\" id=\"chatInput\" placeholder=\"Type a message...\">
                <button onclick=\"sendMessage()\" aria-label=\"Send message\" title=\"Send message\">
                    <i class=\"fas fa-paper-plane text-white\"></i>
                </button>
            </div>
        </div>
    </div>

    <script src=\"https://code.jquery.com/jquery-3.6.0.min.js\"></script>
    <script>
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^=\"#\"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
        
        // Contact form submission
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const statusDiv = document.getElementById('formStatus');
            const submitBtn = this.querySelector('button[type=\"submit\"]');
            
            // Disable submit button and show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';
            
            fetch('/api/contact', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                // Show status message
                statusDiv.classList.remove('hidden');
                
                if (data.status === 'success') {
                    statusDiv.innerHTML = '<p class=\"text-green-400\">' + data.message + '</p>';
                    // Reset form on success
                    document.getElementById('contactForm').reset();
                } else {
                    statusDiv.innerHTML = '<p class=\"text-red-400\">' + data.message + '</p>';
                }
                
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Message';
                
                // Hide status message after 5 seconds
                setTimeout(() => {
                    statusDiv.classList.add('hidden');
                }, 5000);
            })
            .catch(error => {
                statusDiv.classList.remove('hidden');
                statusDiv.innerHTML = '<p class=\"text-red-400\">An error occurred. Please try again later.</p>';
                
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Message';
            });
        });

        // Image Gallery functionality with jQuery
        $(document).ready(function() {
            const galleryImages = [
                \"assets/images/20uttarakhand.avif\",
                \"assets/images/Disaster-Management.jpg\",
                \"assets/images/flood-story_647_123115045946.avif\",
                \"assets/images/istockphoto-1356651057-612x612.jpg\",
                \"assets/images/SAHAAYr-background-with-accident-safety-symbols-flat-vector-illustration_1284-81632.avif\",
                \"assets/images/Wayanad_landslide_1735463122330_1735463122617.jpg\",
                \"assets/images/SAHAAY_Uttrakhand_Indian_Army_Troop_ITBP_10.jpg\",
                \"assets/images/WhatsApp Image 2023-07-16 at 8.05.21 PM.png\"
            ];
            
            let currentImageIndex = 0;
            
            // Click event for gallery images
            $('.gallery-image').on('click', function() {
                const index = $(this).data('index');
                showImage(index);
            });
            
            // Show image in modal
            function showImage(index) {
                currentImageIndex = index;
                
                // Preload image to get correct dimensions
                const img = new Image();
                img.onload = function() {
                    $('#modalImage').attr('src', galleryImages[currentImageIndex]);
                    $('#imageModal').fadeIn(300).removeClass('hidden');
                    $('body').css('overflow', 'hidden');
                    
                    // Add entrance animation
                    $('#modalImage').css({
                        'transform': 'scale(0.9)',
                        'opacity': '0'
                    }).animate({
                        'transform': 'scale(1)',
                        'opacity': '1'
                    }, 300);
                };
                img.src = galleryImages[currentImageIndex];
            }
            
            // Next image button
            $('#nextImageBtn').on('click', function() {
                currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
                $('#modalImage').fadeOut(150, function() {
                    $(this).attr('src', galleryImages[currentImageIndex]).fadeIn(150);
                });
            });
            
            // Previous image button
            $('#prevImageBtn').on('click', function() {
                currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
                $('#modalImage').fadeOut(150, function() {
                    $(this).attr('src', galleryImages[currentImageIndex]).fadeIn(150);
                });
            });
            
            // Close modal button
            $('#closeModalBtn').on('click', function() {
                $('#imageModal').fadeOut(300, function() {
                    $(this).addClass('hidden');
                    $('body').css('overflow', 'auto');
                });
            });
            
            // Close modal when clicking outside the image
            $('#imageModal').on('click', function(event) {
                if (event.target === this) {
                    $('#closeModalBtn').click();
                }
            });
            
            // Keyboard navigation
            $(document).on('keydown', function(event) {
                if ($('#imageModal').hasClass('hidden')) {
                    return;
                }
                
                if (event.key === \"Escape\") {
                    $('#closeModalBtn').click();
                } else if (event.key === \"ArrowRight\") {
                    $('#nextImageBtn').click();
                } else if (event.key === \"ArrowLeft\") {
                    $('#prevImageBtn').click();
                }
            });
            
            // Gallery slideshow functionality
            let animating = false;
            
            $('#slideLeftBtn').on('click', function() {
                if (animating) return;
                animating = true;
                
                $('.gallery-container').find('img:last').hide()
                    .prependTo('.gallery-container')
                    .slideDown(600, function() {
                        animating = false;
                    });
            });
            
            $('#slideRightBtn').on('click', function() {
                if (animating) return;
                animating = true;
                
                $('.gallery-container').find('img:first')
                    .slideUp(600, function() {
                        $(this).appendTo('.gallery-container')
                            .show();
                        animating = false;
                    });
            });
            
            // Add hover animations
            $('.gallery-image').hover(
                function() {
                    $(this).css('transform', 'scale(1.1)');
                },
                function() {
                    $(this).css('transform', 'scale(1)');
                }
            );
        });
        
        // Chat functionality
        const chatButton = document.querySelector('.chat-button');
        const chatContainer = document.querySelector('.chat-container');
        const chatInput = document.getElementById('chatInput');
        const chatMessages = document.querySelector('.chat-messages');
        
        // Gemini API configuration
        const GEMINI_API_KEY = 'AIzaSyBhnwj6QZ4bfb-x5pr9o0aU4myOEs-zVic'; // *** IMPORTANT: Replace with your actual API key here ***
        const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
        
        // Define context about our system for the Gemini model
        const systemContext = `
            You are an AI assistant for the SAHAAY Agency Coordination System, a platform for emergency response 
            coordination, resource management, and agency networking. Your role is to provide helpful information
            about the platform's features including:
            
            1. Real-time tracking of emergency vehicles (ambulances, helicopters, fire trucks)
            2. Interactive map interfaces with dynamic markers and filtering capabilities 
            3. Incident reporting and response mechanisms with email notifications
            4. Resource management and coordination tools
            5. Agency networking for collaborative emergency response
            
            Provide concise, helpful responses about the platform. If asked about signing up,
            direct users to the registration page. For emergency assistance, remind them to
            call their local emergency number instead of using this chat.
        `;
        
        // Chat history to maintain context
        let chatHistory = [
            { role: \"system\", content: systemContext },
            { role: \"model\", content: \"Hello! I'm your SAHAAY assistant, powered by Gemini Flash 2.0. How can I help you learn about our emergency coordination platform?\" }
        ];

        chatButton.addEventListener('click', () => {
            chatContainer.classList.toggle('hidden');
        });

        // Function to close chat
        function closeChat() {
            chatContainer.classList.add('hidden');
        }
        
        // Function to show typing indicator
        function showTypingIndicator() {
            const typingIndicator = document.createElement('div');
            typingIndicator.classList.add('bot-typing');
            typingIndicator.id = 'typingIndicator';
            
            for (let i = 0; i < 3; i++) {
                const dot = document.createElement('div');
                dot.classList.add('typing-dot');
                typingIndicator.appendChild(dot);
            }
            
            chatMessages.appendChild(typingIndicator);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        // Function to remove typing indicator
        function removeTypingIndicator() {
            const typingIndicator = document.getElementById('typingIndicator');
            if (typingIndicator) {
                typingIndicator.remove();
            }
        }
        
        // Function to send message to Gemini Flash 2.0 API
        async function getGeminiResponse(message) {
            try {
                // Prepare the request body
                const requestBody = {
                    contents: [
                        {
                            parts: [
                                { text: systemContext },
                                { text: message }
                            ]
                        }
                    ],
                    generationConfig: {
                        temperature: 0.7,
                        topK: 40,
                        topP: 0.95,
                        maxOutputTokens: 1024,
                    }
                };
                
                // Make API request
                const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(requestBody)
                });
                
                if (!response.ok) {
                    const errorData = await response.json();
                    console.error('API error details:', errorData);
                    throw new Error(`API request failed with status ${response.status}: ${JSON.stringify(errorData)}`);
                }
                
                const data = await response.json();
                const botResponse = data.candidates[0].content.parts[0].text;
                
                return botResponse;
            } catch (error) {
                console.error('Error getting response from Gemini API:', error);
                return \"I'm sorry, I'm having trouble connecting to my knowledge base right now. Please try again later.\";
            }
        }

        // Function to handle sending message
        async function sendMessage() {
            const message = chatInput.value.trim();
            if (message) {
                // Add user message to UI
                const userMessage = document.createElement('div');
                userMessage.classList.add('user-message');
                userMessage.innerHTML = `<p>${message}</p>`;
                chatMessages.appendChild(userMessage);
                
                // Clear input
                chatInput.value = '';
                
                // Add user message to chat history
                chatHistory.push({ role: \"user\", content: message });
                
                // Show typing indicator
                showTypingIndicator();
                
                // Scroll to bottom
                chatMessages.scrollTop = chatMessages.scrollHeight;
                
                try {
                    // Get response from Gemini
                    const botResponse = await getGeminiResponse(message);
                    
                    // Remove typing indicator
                    removeTypingIndicator();
                    
                    // Add bot response to UI
                    const botMessage = document.createElement('div');
                    botMessage.classList.add('bot-message');
                    botMessage.innerHTML = `<p>${botResponse}</p>`;
                    chatMessages.appendChild(botMessage);
                    
                    // Scroll to bottom
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                } catch (error) {
                    console.error('Error in sendMessage:', error);
                    
                    // Remove typing indicator
                    removeTypingIndicator();
                    
                    // Show error message
                    const errorMessage = document.createElement('div');
                    errorMessage.classList.add('bot-message');
                    errorMessage.innerHTML = `<p>I'm sorry, something went wrong. Please try again.</p>`;
                    chatMessages.appendChild(errorMessage);
                    
                    // Scroll to bottom
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }
            }
        }
        
        // Handle Enter key in chat input
        chatInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        });
    </script>
`;