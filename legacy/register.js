export default `
    <div class=\"relative min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden\">
        <!-- Background Video/Image -->
        <div class=\"absolute inset-0 z-0\">
            <img src=\"https://images.unsplash.com/photo-1523861751938-121b5323b48b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80\" alt=\"Emergency Response Background\" class=\"w-full h-full object-cover\">
            <div class=\"absolute inset-0 bg-gradient-to-br from-blue-900/90 via-slate-900/80 to-red-900/80\"></div>
        </div>
        
        <!-- Particles Effect -->
        <div class=\"hero-particles\">
            <div class=\"particle particle-1\"></div>
            <div class=\"particle particle-2\"></div>
            <div class=\"particle particle-3\"></div>
            <div class=\"particle particle-4\"></div>
            <div class=\"particle particle-5\"></div>
            <div class=\"particle particle-6\"></div>
            <div class=\"particle particle-7\"></div>
            <div class=\"particle particle-8\"></div>
        </div>

        <!-- Header Navigation -->
        <div class=\"absolute top-0 left-0 right-0 z-10\">
            <nav class=\"nav-backdrop py-4\">
                <div class=\"container mx-auto px-6 flex justify-between items-center\">
                    <a href=\"landing.html\" class=\"text-3xl font-bold text-white flex items-center text-glow\">
                        <i class=\"fas fa-shield-alt mr-2 text-blue-400 emergency-pulse\"></i>RESCUE
                    </a>
                    <div class=\"flex space-x-4\">
                        <a href=\"index.html\" class=\"px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-all\">Login</a>
                        <a href=\"landing.html\" class=\"px-4 py-2 rounded-lg text-white hover:bg-white/10 transition-all\">Home</a>
                    </div>
                </div>
            </nav>
        </div>

        <div class=\"container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10\">
            <!-- Left Side - Hero Text -->
            <div class=\"lg:col-span-5 flex flex-col justify-center items-start p-8 reveal\">
                <div class=\"mb-6\">
                    <h1 class=\"hero-text text-4xl md:text-5xl font-bold text-white mb-4\">
                        <span class=\"index-1\">Join</span>
                        <span class=\"index-2\">The</span>
                        <span class=\"index-3\">Front</span>
                        <span class=\"index-4\">Lines</span>
                    </h1>
                    <h2 class=\"hero-text text-3xl md:text-4xl font-bold text-red-500 mb-6\">
                        <span class=\"index-5\">Save</span>
                        <span class=\"index-6\">Lives</span>
                        <span class=\"index-7\">Together</span>
                    </h2>
                    <p class=\"text-xl text-gray-300 mb-8 reveal\">
                        Register your agency to join our network of emergency responders and coordinate efforts during critical situations.
                    </p>
                </div>
                
                <div class=\"space-y-6 w-full reveal\">
                    <div class=\"glass-effect p-6 rounded-xl border-l-4 border-blue-500\">
                        <h3 class=\"text-xl font-semibold text-white mb-2 flex items-center\">
                            <i class=\"fas fa-network-wired text-blue-400 mr-2\"></i> Connected Network
                        </h3>
                        <p class=\"text-gray-300\">Access our global network of emergency response agencies for coordinated efforts.</p>
                    </div>
                    
                    <div class=\"glass-effect p-6 rounded-xl border-l-4 border-green-500\">
                        <h3 class=\"text-xl font-semibold text-white mb-2 flex items-center\">
                            <i class=\"fas fa-shield-alt text-green-400 mr-2\"></i> Real-time Coordination
                        </h3>
                        <p class=\"text-gray-300\">Coordinate emergency responses in real-time with agencies across regions.</p>
                    </div>
                    
                    <div class=\"glass-effect p-6 rounded-xl border-l-4 border-red-500\">
                        <h3 class=\"text-xl font-semibold text-white mb-2 flex items-center\">
                            <i class=\"fas fa-chart-line text-red-400 mr-2\"></i> Resource Management
                        </h3>
                        <p class=\"text-gray-300\">Efficiently manage and share resources during critical situations.</p>
                    </div>
                </div>
            </div>

            <!-- Right Side - Registration Form -->
            <div class=\"lg:col-span-7 form-container reveal\">
                <div class=\"glass-effect form-panel w-full space-y-6 p-10 rounded-xl shadow-2xl border border-white/20\">
                    <div class=\"text-center\">
                        <div class=\"inline-block p-4 rounded-full bg-gradient-to-r from-blue-600/30 to-red-600/30 mb-4 emergency-pulse\">
                            <i class=\"fas fa-user-plus text-3xl text-blue-400\"></i>
                        </div>
                        <h2 class=\"text-3xl font-bold tracking-tight text-white text-glow\">
                            Register Your Rescue Agency
                        </h2>
                        <p class=\"mt-2 text-gray-300\">
                            Complete the form below to join our emergency response network
                        </p>
                    </div>
                    <form class=\"mt-8 space-y-6\" action=\"/api/auth/register\" method=\"POST\">
                        <div class=\"grid grid-cols-1 gap-6 md:grid-cols-2\">
                            <div class=\"reveal delay-01\">
                                <label for=\"agency-name\" class=\"block text-sm font-medium text-gray-200\">Agency Name</label>
                                <div class=\"mt-1 relative rounded-md shadow-sm\">
                                    <div class=\"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none\">
                                        <i class=\"fas fa-building text-gray-400\"></i>
                                    </div>
                                    <input type=\"text\" id=\"agency-name\" name=\"agency-name\" required
                                        class=\"input-field block w-full pl-10 pr-3 py-3 rounded-md bg-white/10 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500\">
                                </div>
                            </div>

                            <div class=\"reveal delay-02\">
                                <label for=\"agency-type\" class=\"block text-sm font-medium text-gray-200\">Agency Type</label>
                                <div class=\"mt-1 relative rounded-md shadow-sm\">
                                    <div class=\"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none\">
                                        <i class=\"fas fa-tag text-gray-400\"></i>
                                    </div>
                                    <select id=\"agency-type\" name=\"agency-type\" required title=\"Select agency type\"
                                        class=\"input-field block w-full pl-10 pr-3 py-3 rounded-md bg-white/10 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500\">
                                        <option value=\"\">Select Type</option>
                                        <option value=\"fire\">Fire Department</option>
                                        <option value=\"medical\">Medical Emergency</option>
                                        <option value=\"police\">Police</option>
                                        <option value=\"search\">Search and Rescue</option>
                                        <option value=\"disaster\">Disaster Response</option>
                                    </select>
                                </div>
                            </div>

                            <div class=\"reveal delay-03\">
                                <label for=\"email\" class=\"block text-sm font-medium text-gray-200\">Email Address</label>
                                <div class=\"mt-1 relative rounded-md shadow-sm\">
                                    <div class=\"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none\">
                                        <i class=\"fas fa-envelope text-gray-400\"></i>
                                    </div>
                                    <input type=\"email\" id=\"email\" name=\"email\" required
                                        class=\"input-field block w-full pl-10 pr-3 py-3 rounded-md bg-white/10 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500\">
                                </div>
                            </div>

                            <div class=\"reveal delay-04\">
                                <label for=\"phone\" class=\"block text-sm font-medium text-gray-200\">Emergency Contact Number</label>
                                <div class=\"mt-1 relative rounded-md shadow-sm\">
                                    <div class=\"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none\">
                                        <i class=\"fas fa-phone text-gray-400\"></i>
                                    </div>
                                    <input type=\"tel\" id=\"phone\" name=\"phone\" required
                                        class=\"input-field block w-full pl-10 pr-3 py-3 rounded-md bg-white/10 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500\">
                                </div>
                            </div>

                            <div class=\"reveal delay-05\">
                                <label for=\"password\" class=\"block text-sm font-medium text-gray-200\">Password</label>
                                <div class=\"mt-1 relative rounded-md shadow-sm\">
                                    <div class=\"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none\">
                                        <i class=\"fas fa-lock text-gray-400\"></i>
                                    </div>
                                    <input type=\"password\" id=\"password\" name=\"password\" required
                                        class=\"input-field block w-full pl-10 pr-3 py-3 rounded-md bg-white/10 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500\">
                                </div>
                            </div>

                            <div class=\"reveal delay-06\">
                                <label for=\"confirm-password\" class=\"block text-sm font-medium text-gray-200\">Confirm Password</label>
                                <div class=\"mt-1 relative rounded-md shadow-sm\">
                                    <div class=\"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none\">
                                        <i class=\"fas fa-lock text-gray-400\"></i>
                                    </div>
                                    <input type=\"password\" id=\"confirm-password\" name=\"confirm-password\" required
                                        class=\"input-field block w-full pl-10 pr-3 py-3 rounded-md bg-white/10 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500\">
                                </div>
                            </div>

                            <div class=\"col-span-2 reveal delay-07\">
                                <label for=\"address\" class=\"block text-sm font-medium text-gray-200\">Headquarters Address</label>
                                <div class=\"mt-1 relative rounded-md shadow-sm\">
                                    <div class=\"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none\">
                                        <i class=\"fas fa-map-marker-alt text-gray-400\"></i>
                                    </div>
                                    <textarea id=\"address\" name=\"address\" rows=\"3\" required
                                        class=\"input-field block w-full pl-10 pr-3 py-3 rounded-md bg-white/10 border border-gray-600 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500\"></textarea>
                                </div>
                            </div>

                            <div class=\"col-span-2 reveal delay-08\">
                                <label class=\"block text-sm font-medium text-gray-200 mb-2\">Available Resources</label>
                                <div class=\"grid grid-cols-2 md:grid-cols-4 gap-4\">
                                    <div class=\"checkbox-container flex items-center space-x-3 bg-white/5 p-3 rounded-lg border border-transparent hover:border-blue-500/50\">
                                        <input type=\"checkbox\" id=\"ambulance\" name=\"resources[]\" value=\"ambulance\"
                                            class=\"h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500\">
                                        <label for=\"ambulance\" class=\"text-sm text-gray-200\">
                                            <i class=\"fas fa-ambulance mr-1 text-red-400\"></i> Ambulances
                                        </label>
                                    </div>
                                    <div class=\"checkbox-container flex items-center space-x-3 bg-white/5 p-3 rounded-lg border border-transparent hover:border-blue-500/50\">
                                        <input type=\"checkbox\" id=\"helicopter\" name=\"resources[]\" value=\"helicopter\"
                                            class=\"h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500\">
                                        <label for=\"helicopter\" class=\"text-sm text-gray-200\">
                                            <i class=\"fas fa-helicopter mr-1 text-blue-400\"></i> Helicopters
                                        </label>
                                    </div>
                                    <div class=\"checkbox-container flex items-center space-x-3 bg-white/5 p-3 rounded-lg border border-transparent hover:border-blue-500/50\">
                                        <input type=\"checkbox\" id=\"fire-truck\" name=\"resources[]\" value=\"fire-truck\"
                                            class=\"h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500\">
                                        <label for=\"fire-truck\" class=\"text-sm text-gray-200\">
                                            <i class=\"fas fa-truck mr-1 text-orange-400\"></i> Fire Trucks
                                        </label>
                                    </div>
                                    <div class=\"checkbox-container flex items-center space-x-3 bg-white/5 p-3 rounded-lg border border-transparent hover:border-blue-500/50\">
                                        <input type=\"checkbox\" id=\"rescue-boat\" name=\"resources[]\" value=\"rescue-boat\"
                                            class=\"h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500\">
                                        <label for=\"rescue-boat\" class=\"text-sm text-gray-200\">
                                            <i class=\"fas fa-ship mr-1 text-teal-400\"></i> Rescue Boats
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class=\"reveal delay-09\">
                            <button type=\"submit\"
                                class=\"btn-glow w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-red-600 hover:from-blue-700 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300\">
                                <i class=\"fas fa-user-plus mr-2\"></i> Register Agency
                            </button>
                        </div>

                        <div class=\"text-center reveal delay-10\">
                            <a href=\"index.html\" class=\"font-medium text-blue-300 hover:text-blue-200 flex items-center justify-center transition-all duration-300 hover:scale-105\">
                                <i class=\"fas fa-arrow-left mr-2\"></i> Already registered? Sign in
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Form submission handler
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            fetch('/api/auth/register', {
                method: 'POST',
                body: new FormData(this)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert(data.message);
                    window.location.href = 'index.html'; // Redirect to login page
                } else {
                    alert(data.error || 'Registration failed. Please try again.');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            });
        });

        // Reveal animations on scroll
        function reveal() {
            const reveals = document.querySelectorAll('.reveal');
            
            reveals.forEach(element => {
                const windowHeight = window.innerHeight;
                const elementTop = element.getBoundingClientRect().top;
                const elementVisible = 150;
                
                if (elementTop < windowHeight - elementVisible) {
                    element.classList.add('active');
                }
            });
        }
        
        window.addEventListener('scroll', reveal);
        window.addEventListener('load', () => {
            // Trigger reveal on page load
            setTimeout(reveal, 300);
            
            // Add floating animation to particles
            const particles = document.querySelectorAll('.particle');
            particles.forEach(particle => {
                const randomX = Math.random() * 30 - 15;
                const randomY = Math.random() * 30 - 15;
                const randomDelay = Math.random() * 5;
                const randomDuration = 5 + Math.random() * 10;
                
                // We don't need to set these anymore as they're in CSS classes
                // particle.style.animationDelay = `${randomDelay}s`;
                // particle.style.animationDuration = `${randomDuration}s`;
            });
            
            // Add hover effects to form fields
            const formFields = document.querySelectorAll('.input-field');
            formFields.forEach(field => {
                field.addEventListener('focus', () => {
                    field.classList.add('scale-105');
                });
                
                field.addEventListener('blur', () => {
                    field.classList.remove('scale-105');
                });
            });
        });
    </script>
`;