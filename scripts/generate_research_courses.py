import os

courses = {
    "research": [
        ("M.Phil. (Computer Science)", "mphil-cs"),
        ("M.Phil. (Management)", "mphil-management"),
        ("M.Phil. (Commerce)", "mphil-commerce"),
        ("M.Phil. (Tamil)", "mphil-tamil"),
        ("M.Phil. (English)", "mphil-english"),
        ("M.Phil. (Library Science)", "mphil-library-science"),
        ("Ph.D (Computer Science)", "phd-cs"),
        ("Ph.D (Management)", "phd-management"),
        ("Ph.D (Commerce)", "phd-commerce"),
        ("Ph.D (Tamil)", "phd-tamil"),
        ("Ph.D (English)", "phd-english"),
        ("Ph.D (Library and Information Science)", "phd-library-science")
    ]
}

HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <link rel="icon" type="image/png" href="/static/images/Favicon.png">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{course_name} | Research Programmes | Dr. SNSRCAS</title>

    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Poppins:wght@600;700;800&display=swap"
        rel="stylesheet">

    <style>
        body {{
            font-family: 'Inter', sans-serif;
        }}

        h1,
        h2,
        h3,
        h4 {{
            font-family: 'Poppins', sans-serif;
        }}

        .branding-bg {{
            background-color: #B0CB1F;
        }}

        .branding-text {{
            color: #B0CB1F;
        }}
        
        .branding-border {{
            border-color: #B0CB1F;
        }}
        
        .glass-card {{
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }}
    </style>
    <script src="/static/js/components.js" defer></script>
</head>

<body class="bg-gray-50 antialiased">
    <app-header></app-header>

    <main>
        <!-- Hero Section -->
        <section class="pt-32 pb-24 text-white relative overflow-hidden">
            <div class="absolute inset-0 z-0">
                <img src="/static/images/hero.png" alt="{course_name} Hero" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
            </div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="flex gap-4 mb-8">
                    <a href="/programmes/research.html" class="inline-flex items-center text-sm font-medium text-gray-300 hover:text-white transition">
                        <i class="fas fa-arrow-left mr-2"></i> M.Phil Programmes
                    </a>
                    <span class="text-gray-400">|</span>
                    <a href="/programmes/phd.html" class="inline-flex items-center text-sm font-medium text-gray-300 hover:text-white transition">
                        Ph.D Programmes
                    </a>
                </div>
                
                <div class="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div class="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-semibold tracking-wider text-[#B0CB1F] mb-6">
                            RESEARCH PROGRAMME
                        </div>
                        <h1 class="text-4xl lg:text-6xl font-extrabold mb-6 leading-tight">{course_name}</h1>
                        <p class="text-xl opacity-90 leading-relaxed mb-8">
                            Pursue excellence in your field through cutting-edge doctoral and academic research.
                        </p>
                        <div class="flex flex-wrap gap-4">
                            <a href="#overview" class="branding-bg text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition shadow-lg shadow-green-500/30">
                                Explore Research
                            </a>
                            <a href="/admissions" class="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition backdrop-blur-sm">
                                Apply Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Course Details -->
        <section id="overview" class="py-20 -mt-10 relative z-20">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <!-- Quick Stats -->
                <div class="glass-card rounded-2xl shadow-xl p-8 mb-16 border-t-4 border-t-[#B0CB1F] transform -translate-y-8">
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
                        <div class="text-center">
                            <i class="fas fa-clock text-3xl branding-text mb-3"></i>
                            <h4 class="text-gray-500 font-medium text-sm uppercase tracking-wider mb-1">Duration</h4>
                            <p class="text-xl font-bold text-gray-900">2-4 Years</p>
                        </div>
                        <div class="text-center">
                            <i class="fas fa-graduation-cap text-3xl branding-text mb-3"></i>
                            <h4 class="text-gray-500 font-medium text-sm uppercase tracking-wider mb-1">Eligibility</h4>
                            <p class="text-xl font-bold text-gray-900">Postgraduate Degree</p>
                        </div>
                        <div class="text-center">
                            <i class="fas fa-building text-3xl branding-text mb-3"></i>
                            <h4 class="text-gray-500 font-medium text-sm uppercase tracking-wider mb-1">Research Center</h4>
                            <p class="text-xl font-bold text-gray-900">Coimbatore</p>
                        </div>
                        <div class="text-center">
                            <i class="fas fa-microscope text-3xl branding-text mb-3"></i>
                            <h4 class="text-gray-500 font-medium text-sm uppercase tracking-wider mb-1">Facilities</h4>
                            <p class="text-xl font-bold text-gray-900">Advanced Labs</p>
                        </div>
                    </div>
                </div>

                <div class="grid lg:grid-cols-3 gap-12">
                    <!-- Main Content -->
                    <div class="lg:col-span-2 space-y-12">
                        
                        <!-- Overview -->
                        <div>
                            <div class="flex items-center space-x-3 mb-6">
                                <span class="w-10 h-10 rounded-full branding-bg/10 flex items-center justify-center branding-text">
                                    <i class="fas fa-book-open"></i>
                                </span>
                                <h2 class="text-3xl font-bold text-gray-900">Research Overview</h2>
                            </div>
                            <div class="grid lg:grid-cols-2 gap-8 items-stretch">
                                <div class="prose max-w-none text-gray-600 space-y-4 text-lg">
                                    <p>
                                        The <strong>{course_name}</strong> program at Dr. SNS Rajalakshmi College of Arts and Science offers scholars a robust platform for intensive and profound academic inquiry.
                                    </p>
                                    <p>
                                        Our institution provides superior infrastructure, continuous mentorship from seasoned academicians, and a collaborative environment that catalyzes scholarly achievements and publications.
                                    </p>
                                </div>
                                <div class="relative rounded-3xl overflow-hidden shadow-lg border border-gray-100 group h-full min-h-[250px]">
                                    <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students in Classroom" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                                </div>
                            </div>
                        </div>

                        <!-- Career Opportunities -->
                        <div class="bg-[#f8fafc] rounded-3xl p-8 shadow-sm border border-gray-100 mt-12">
                            <div class="flex items-center space-x-3 mb-6">
                                <span class="w-10 h-10 rounded-full branding-bg/10 flex items-center justify-center branding-text">
                                    <i class="fas fa-rocket"></i>
                                </span>
                                <h2 class="text-2xl font-bold text-gray-900">Career Opportunities</h2>
                            </div>
                            <p class="text-gray-600 mb-6">Achieving a research degree in <strong>{course_name}</strong> opens doors to highly respected and specialized career paths:</p>
                            <div class="grid sm:grid-cols-2 gap-4">
                                <div class="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                                    <i class="fas fa-university branding-text"></i>
                                    <span class="font-medium text-gray-800">University Professor</span>
                                </div>
                                <div class="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                                    <i class="fas fa-flask branding-text"></i>
                                    <span class="font-medium text-gray-800">Lead Research Scientist</span>
                                </div>
                                <div class="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                                    <i class="fas fa-bullseye branding-text"></i>
                                    <span class="font-medium text-gray-800">Policy Advisor / Consultant</span>
                                </div>
                                <div class="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                                    <i class="fas fa-user-ninja branding-text"></i>
                                    <span class="font-medium text-gray-800">Subject Matter Expert</span>
                                </div>
                            </div>
                        </div>

                    </div>

                    <!-- Sidebar -->
                    <div class="space-y-8">
                        <div class="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                            <div class="absolute top-0 right-0 w-32 h-32 bg-[#B0CB1F] rounded-full filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
                            
                            <h3 class="text-2xl font-bold mb-2 relative z-10">Admissions Open</h3>
                            <p class="text-gray-400 mb-6 text-sm relative z-10">Academic Year 2026-27</p>
                            
                            <div class="space-y-3 relative z-10">
                                <a href="/admissions" class="block w-full text-center branding-bg text-white py-3 rounded-xl font-bold hover:bg-opacity-90 transition">
                                    Apply Now
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    </main>

    <app-footer></app-footer>
</body>

</html>
"""

def generate_pages():
    output_dir = "/Users/user/Downloads/SNS Rajalakshmi/programmes/research"
    os.makedirs(output_dir, exist_ok=True)
    
    count = 0
    for category, items in courses.items():
        for course_name, filename in items:
            filepath = os.path.join(output_dir, f"{filename}.html")
            
            html_content = HTML_TEMPLATE.format(course_name=course_name)
            
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(html_content)
                
            count += 1
            print(f"Generated {filepath}")
            
    print(f"\\nSuccessfully generated {count} course pages.")

if __name__ == "__main__":
    generate_pages()
