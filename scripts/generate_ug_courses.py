import os

# List of courses mapping to their filenames
courses = {
    "m-and-c": [
        ("BBA", "bba"),
        ("BBA (Computer Application)", "bba-ca"),
        ("B.Com.", "bcom"),
        ("B.Com. (Computer Application)", "bcom-ca"),
        ("B.Com. (Information Technology)", "bcom-it"),
        ("B.Com. Digital Marketing & Data Mining", "bcom-dm"),
        ("B.Com. (Professional Accounting)", "bcom-pa")
    ],
    "c-and-it": [
        ("BCA", "bca"),
        ("B.Sc. (Computer Science)", "bsc-cs"),
        ("B.Sc. (Information Technology)", "bsc-it"),
        ("B.Sc. CS (Artificial Intelligence and Data Science)", "bsc-cs-ai-ds"),
        ("B.Sc. CS with Cyber Security", "bsc-cs-cyber"),
        ("B.Sc. CS with Data Analytics", "bsc-cs-data-analytics"),
        ("B.Sc. CS (Data Science & Visualisation)", "bsc-cs-dsv")
    ],
    "emerging": [
        ("B.Sc. CS (AI, ML & DS)*", "bsc-cs-ai-ml-ds"),
        ("B.Sc. CS (Agentic AI)*", "bsc-cs-agentic-ai"),
        ("B.Sc. CS (Generative AI)*", "bsc-cs-gen-ai"),
        ("B.Sc. CS (DevOps & Cloud)", "bsc-cs-devops-cloud"),
        ("B.Sc. CS (Full Stack Web Development)", "bsc-cs-full-stack")
    ],
    "applied": [
        ("B.Sc. (Costume Design and Fashion)", "bsc-cdf"),
        ("B.Sc. (Psychology)", "bsc-psychology")
    ]
}

HTML_TEMPLATE = """<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <link rel="icon" type="image/png" href="/static/images/Favicon.png">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{course_name} | UG Programmes | Dr. SNSRCAS</title>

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

        .hero-gradient {{
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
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
                <a href="/programmes/ug.html" class="inline-flex items-center text-sm font-medium text-gray-300 hover:text-white transition mb-8">
                    <i class="fas fa-arrow-left mr-2"></i> Back to UG Programmes
                </a>
                
                <div class="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <div class="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm font-semibold tracking-wider text-[#B0CB1F] mb-6">
                            UNDERGRADUATE PROGRAMME
                        </div>
                        <h1 class="text-4xl lg:text-6xl font-extrabold mb-6 leading-tight">{course_name}</h1>
                        <p class="text-xl opacity-90 leading-relaxed mb-8">
                            Building strong foundations through expert guidance, industry-aligned curriculum, and practical learning experiences.
                        </p>
                        <div class="flex flex-wrap gap-4">
                            <a href="#overview" class="branding-bg text-white px-8 py-4 rounded-xl font-bold hover:bg-opacity-90 transition shadow-lg shadow-green-500/30">
                                Explore Course
                            </a>
                            <a href="/admissions" class="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition backdrop-blur-sm">
                                Apply Now
                            </a>
                        </div>
                    </div>
                    
                    <div class="hidden lg:block relative">
                        <!-- Decorative element or image placeholder -->
                        <div class="absolute inset-0 bg-gradient-to-tr from-[#B0CB1F]/40 to-transparent rounded-3xl transform rotate-3 scale-105"></div>
                        <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students" class="relative rounded-3xl shadow-2xl object-cover h-[400px] w-full border border-white/10">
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
                            <p class="text-xl font-bold text-gray-900">3 Years (6 Semesters)</p>
                        </div>
                        <div class="text-center">
                            <i class="fas fa-graduation-cap text-3xl branding-text mb-3"></i>
                            <h4 class="text-gray-500 font-medium text-sm uppercase tracking-wider mb-1">Eligibility</h4>
                            <p class="text-xl font-bold text-gray-900">+2 Pass (Any Stream)</p>
                        </div>
                        <div class="text-center">
                            <i class="fas fa-building text-3xl branding-text mb-3"></i>
                            <h4 class="text-gray-500 font-medium text-sm uppercase tracking-wider mb-1">Campus</h4>
                            <p class="text-xl font-bold text-gray-900">Coimbatore</p>
                        </div>
                        <div class="text-center">
                            <i class="fas fa-briefcase text-3xl branding-text mb-3"></i>
                            <h4 class="text-gray-500 font-medium text-sm uppercase tracking-wider mb-1">Placement</h4>
                            <p class="text-xl font-bold text-gray-900">100% Assistance</p>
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
                                <h2 class="text-3xl font-bold text-gray-900">Program Overview</h2>
                            </div>
                            <div class="grid lg:grid-cols-2 gap-8 items-stretch">
                                <div class="prose max-w-none text-gray-600 space-y-4 text-lg">
                                    <p>
                                        The <strong>{course_name}</strong> program at Dr. SNS Rajalakshmi College of Arts and Science is meticulously designed to provide students with a comprehensive understanding of core concepts while integrating modern industry practices.
                                    </p>
                                    <p>
                                        Every student appreciates that their undergraduate years are a crucial time of intellectual growth, skill discovery, and professional learning. Our curriculum is inquiry and practical-based, with a strong focus on developing real-world analytical and problem-solving skills.
                                    </p>
                                    <p>
                                        Great emphasis is placed on developing employable skills so that each student is given a "head start" in their career. The wonderful world of hands-on projects, industry internships, case studies, and corporate interactions within our vibrant campus environment stimulates students' innovation capabilities.
                                    </p>
                                </div>
                                <div class="relative rounded-3xl overflow-hidden shadow-lg border border-gray-100 group h-full min-h-[250px]">
                                    <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Students in Classroom" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                                </div>
                            </div>
                        </div>

                        <!-- Highlights -->
                        <div class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                            <h2 class="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Key Highlights</h2>
                            <ul class="space-y-4">
                                <li class="flex">
                                    <i class="fas fa-check-circle branding-text text-xl mt-1 mr-4"></i>
                                    <div>
                                        <h4 class="font-bold text-gray-900">Industry-Aligned Curriculum</h4>
                                        <p class="text-gray-600 text-sm mt-1">Syllabus regularly updated in consultation with industry experts to ensure relevance.</p>
                                    </div>
                                </li>
                                <li class="flex">
                                    <i class="fas fa-check-circle branding-text text-xl mt-1 mr-4"></i>
                                    <div>
                                        <h4 class="font-bold text-gray-900">Practical & Experiential Learning</h4>
                                        <p class="text-gray-600 text-sm mt-1">Focus on case studies, project work, and lab sessions over pure theory.</p>
                                    </div>
                                </li>
                                <li class="flex">
                                    <i class="fas fa-check-circle branding-text text-xl mt-1 mr-4"></i>
                                    <div>
                                        <h4 class="font-bold text-gray-900">Expert Faculty</h4>
                                        <p class="text-gray-600 text-sm mt-1">Learn from experienced academicians and visiting corporate professionals.</p>
                                    </div>
                                </li>
                                <li class="flex">
                                    <i class="fas fa-check-circle branding-text text-xl mt-1 mr-4"></i>
                                    <div>
                                        <h4 class="font-bold text-gray-900">Design Thinking Methodology</h4>
                                        <p class="text-gray-600 text-sm mt-1">Integrated problem-solving framework embedded across all our courses.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        
                        <!-- Career Opportunities -->
                        <div class="bg-[#f8fafc] rounded-3xl p-8 shadow-sm border border-gray-100 mt-12">
                            <div class="flex items-center space-x-3 mb-6">
                                <span class="w-10 h-10 rounded-full branding-bg/10 flex items-center justify-center branding-text">
                                    <i class="fas fa-rocket"></i>
                                </span>
                                <h2 class="text-2xl font-bold text-gray-900">Career Opportunities</h2>
                            </div>
                            <p class="text-gray-600 mb-6">Graduates of the <strong>{course_name}</strong> program are highly sought after by top-tier companies. Our dedicated placement cell ensures robust industry connections, preparing students for diverse and dynamic roles such as:</p>
                            <div class="grid sm:grid-cols-2 gap-4">
                                <div class="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                                    <i class="fas fa-chart-line branding-text"></i>
                                    <span class="font-medium text-gray-800">Industry Analyst & Consultant</span>
                                </div>
                                <div class="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                                    <i class="fas fa-laptop-code branding-text"></i>
                                    <span class="font-medium text-gray-800">Technical Specialist</span>
                                </div>
                                <div class="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                                    <i class="fas fa-project-diagram branding-text"></i>
                                    <span class="font-medium text-gray-800">Project & Team Leader</span>
                                </div>
                                <div class="flex items-center space-x-3 bg-white p-4 rounded-xl shadow-sm border border-gray-50">
                                    <i class="fas fa-lightbulb branding-text"></i>
                                    <span class="font-medium text-gray-800">Innovator / Entrepreneur</span>
                                </div>
                            </div>
                        </div>

                    </div>

                    <!-- Sidebar -->
                    <div class="space-y-8">
                        
                        <!-- Contact/Admission Widget -->
                        <div class="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                            <div class="absolute top-0 right-0 w-32 h-32 bg-[#B0CB1F] rounded-full filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
                            
                            <h3 class="text-2xl font-bold mb-2 relative z-10">Admissions Open</h3>
                            <p class="text-gray-400 mb-6 text-sm relative z-10">Academic Year 2026-27</p>
                            
                            <ul class="space-y-4 mb-8 relative z-10">
                                <li class="flex items-center text-sm">
                                    <i class="fas fa-calendar-alt w-6 branding-text"></i> Limited Seats Available
                                </li>
                                <li class="flex items-center text-sm">
                                    <i class="fas fa-award w-6 branding-text"></i> Merit Scholarships
                                </li>
                                <li class="flex items-center text-sm">
                                    <i class="fas fa-headset w-6 branding-text"></i> Career Counseling
                                </li>
                            </ul>
                            
                            <div class="space-y-3 relative z-10">
                                <a href="/admissions" class="block w-full text-center branding-bg text-white py-3 rounded-xl font-bold hover:bg-opacity-90 transition">
                                    Apply Now
                                </a>
                                <a href="/brochure" class="block w-full text-center bg-white/10 text-white py-3 rounded-xl font-bold hover:bg-white/20 transition border border-white/10">
                                    Download Brochure
                                </a>
                            </div>
                        </div>

                        <!-- Related Links -->
                        <div class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                            <h3 class="font-bold text-gray-900 mb-4 text-lg">Quick Links</h3>
                            <ul class="space-y-3">
                                <li>
                                    <a href="/facilities" class="flex justify-between items-center text-gray-600 hover:branding-text transition group">
                                        Campus Facilities
                                        <i class="fas fa-chevron-right text-xs text-gray-300 group-hover:branding-text transition-transform transform group-hover:translate-x-1"></i>
                                    </a>
                                </li>
                                <li class="pt-3 border-t border-gray-50">
                                    <a href="/success-stories" class="flex justify-between items-center text-gray-600 hover:branding-text transition group">
                                        Alumni Success Stories
                                        <i class="fas fa-chevron-right text-xs text-gray-300 group-hover:branding-text transition-transform transform group-hover:translate-x-1"></i>
                                    </a>
                                </li>
                                <li class="pt-3 border-t border-gray-50">
                                    <a href="/contact" class="flex justify-between items-center text-gray-600 hover:branding-text transition group">
                                        Contact Department
                                        <i class="fas fa-chevron-right text-xs text-gray-300 group-hover:branding-text transition-transform transform group-hover:translate-x-1"></i>
                                    </a>
                                </li>
                            </ul>
                        </div>

                    </div>
                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="py-20 bg-gray-50 overflow-hidden">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="bg-[#B0CB1F] rounded-3xl p-12 text-center text-white shadow-2xl relative">
                    <h2 class="text-4xl font-bold mb-6">Give Your Career the Best Start</h2>
                    <p class="text-xl mb-10 opacity-90 max-w-2xl mx-auto">Join Dr. SNSRCAS and watch your professional journey thrive in a dynamic learning environment.</p>
                    <a href="/admissions"
                        class="inline-block bg-white text-[#B0CB1F] px-10 py-5 rounded-2xl font-black text-xl hover:bg-gray-100 transition shadow-xl transform hover:-translate-y-1">
                        ADMISSION ENQUIRY <i class="fas fa-paper-plane ml-3"></i>
                    </a>
                </div>
            </div>
        </section>
    </main>

    <app-footer></app-footer>
</body>

</html>
"""

def generate_pages():
    output_dir = "/Users/user/Downloads/SNS Rajalakshmi/programmes/ug"
    os.makedirs(output_dir, exist_ok=True)
    
    count = 0
    for category, items in courses.items():
        for course_name, filename in items:
            filepath = os.path.join(output_dir, f"{filename}.html")
            
            # format the HTML
            html_content = HTML_TEMPLATE.format(course_name=course_name)
            
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(html_content)
                
            count += 1
            print(f"Generated {filepath}")
            
    print(f"\\nSuccessfully generated {count} course pages.")

if __name__ == "__main__":
    generate_pages()
