# Course Detail Page - Visual Structure Guide

## Page Layout Overview

### Desktop View (1024px+)
```
┌─────────────────────────────────────────────────────────────┐
│                       NAVIGATION BAR                         │
│                   (Header Component)                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                                                               │
│                    HERO SECTION (PageHeader)                │
│                                                               │
│  [Background Image with Gradient Overlay]                   │
│  Title: "B.Sc Computer Science"                             │
│  Tagline: "Learn programming, algorithms and system design" │
│  Breadcrumb: Home > Programmes > UG                         │
│                                                               │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────────────────┬──────────────────────────┐
│  LEFT COLUMN (66%)               │  RIGHT COLUMN (34%)      │
│                                  │  [STICKY SIDEBAR]        │
│  📖 ABOUT THE COURSE             │  ┌────────────────────┐  │
│  ─────────────────────           │  │ Course Image       │  │
│  [Multi-paragraph description]   │  │ [400x300px]        │  │
│  [Explains focus, importance]    │  │                    │  │
│  [Target audience]               │  └────────────────────┘  │
│                                  │                          │
│  🎓 WHAT YOU WILL LEARN          │  ┌────────────────────┐  │
│  ─────────────────────           │  │ Course Highlights  │  │
│  [2-Column Grid of Topics]       │  │ Duration: 3 years  │  │
│  ✓ Programming Fundamentals      │  │ Eligibility: 10+2  │  │
│  ✓ Data Structures & Algorithms  │  │ ★ Approved by UGC  │  │
│  ✓ Database Management           │  └────────────────────┘  │
│  ✓ Operating Systems             │                          │
│  ✓ Web Technologies              │  ┌────────────────────┐  │
│  ✓ Cloud Computing               │  │   APPLY NOW    →   │  │
│  ✓ AI & Machine Learning         │  │ [Green Button]     │  │
│  ✓ Final Year Project            │  └────────────────────┘  │
│                                  │                          │
│  💼 CAREER OPPORTUNITIES          │  ┌────────────────────┐  │
│  ─────────────────────           │  │  REQUEST INFO  →   │  │
│  [2-Column Grid of Cards]        │  │ [Outlined Button]  │  │
│  ┌─────────────┐  ┌─────────────┐│  └────────────────────┘  │
│  │ Software    │  │ Data Analyst││                          │
│  │ Developer   │  │             ││  ┌────────────────────┐  │
│  │ Build and   │  │ Interpret   ││  │ HAVE QUESTIONS?    │  │
│  │ maintain... │  │ complex...  ││  │ Our admissions     │  │
│  └─────────────┘  └─────────────┘│  │ team is here...    │  │
│  [More career cards...]          │  │ Contact Us →       │  │
│                                  │  └────────────────────┘  │
│  ℹ️ KEY INFORMATION               │                          │
│  ─────────────────────           │                          │
│  [Eligibility Criteria]          │                          │
│  [Programme Duration]            │                          │
│  [Accreditation Details]         │                          │
│                                  │                          │
└──────────────────────────────────┴──────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│              EXPLORE OTHER PROGRAMMES                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ B.Sc CS      │  │ BCA          │  │ M.Sc CS      │      │
│  │ Learn prog...│  │ Application..│  │ Postgraduate │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                       FOOTER                                │
│                   (Footer Component)                        │
└─────────────────────────────────────────────────────────────┘
```

---

### Mobile View (320-640px)
```
┌─────────────────────────────┐
│    NAVIGATION BAR           │
└─────────────────────────────┘

┌─────────────────────────────┐
│                             │
│      HERO SECTION           │
│  [Background Image]         │
│  Title                      │
│  Tagline                    │
│  Breadcrumb                 │
│                             │
└─────────────────────────────┘

┌─────────────────────────────┐
│   Course Image              │
│   [Full Width]              │
└─────────────────────────────┘

┌─────────────────────────────┐
│   APPLY NOW                 │
│   [Full Width Button]       │
└─────────────────────────────┘

┌─────────────────────────────┐
│   REQUEST INFO              │
│   [Full Width Button]       │
└─────────────────────────────┘

┌─────────────────────────────┐
│ 📖 ABOUT THE COURSE        │
│ ─────────────────────       │
│ [Full description]          │
└─────────────────────────────┘

┌─────────────────────────────┐
│ 🎓 WHAT YOU WILL LEARN     │
│ ─────────────────────       │
│ [Single Column Grid]        │
│ ✓ Topic 1                   │
│ ✓ Topic 2                   │
│ ... (stacked vertically)    │
└─────────────────────────────┘

┌─────────────────────────────┐
│ 💼 CAREER OPPORTUNITIES    │
│ ─────────────────────       │
│ [Single Column Cards]       │
│ ┌─────────────────────────┐ │
│ │ Software Developer      │ │
│ │ Build and maintain...   │ │
│ └─────────────────────────┘ │
│ [More career cards...]      │
└─────────────────────────────┘

┌─────────────────────────────┐
│ ℹ️ KEY INFORMATION          │
│ ─────────────────────       │
│ Eligibility: ...            │
│ Duration: ...               │
│ Accreditation: ...          │
└─────────────────────────────┘

┌─────────────────────────────┐
│ HAVE QUESTIONS?             │
│ Our admissions team...      │
│ Contact Us →                │
└─────────────────────────────┘

┌─────────────────────────────┐
│ EXPLORE OTHER PROGRAMMES    │
│ [Stacked cards]             │
│ ┌─────────────────────────┐ │
│ │ B.Sc Computer Science   │ │
│ │ Learn programming...    │ │
│ └─────────────────────────┘ │
│ [More programmes...]        │
└─────────────────────────────┘

┌─────────────────────────────┐
│        FOOTER               │
└─────────────────────────────┘
```

---

## Component Breakdown

### 1. Hero Section (PageHeader)
```
┌───────────────────────────────────────────┐
│ [Background Image]                        │
│ [Dark Gradient Overlay]                   │
│                                           │
│ ┌─────────────────────────────────────┐  │
│ │ Home > Programmes > UG              │  │
│ │                                     │  │
│ │ B.Sc Computer Science               │  │
│ │ Learn programming, algorithms...    │  │
│ │                                     │  │
│ │ ━━━━━━━━━━━  (Green underline)      │  │
│ │                                     │  │
│ │ ▼  (Scroll indicator)               │  │
│ └─────────────────────────────────────┘  │
│                                           │
└───────────────────────────────────────────┘
```

**CSS Classes**:
- Container: `h-[40vh] min-h-[400px] relative`
- Image: `absolute inset-0 object-cover`
- Gradient: `bg-gradient-to-r from-black/70 via-black/50 to-black/30`
- Text: `relative z-10 text-white text-center`

---

### 2. About Section
```
┌──────────────────────────────────┐
│ 📖 About the Course              │
│ ──────────────────────────────── │
│                                  │
│ A modern undergraduate programme │
│ that introduces students to core │
│ areas of computer science...     │
│                                  │
│ This course equips students with │
│ strong foundational knowledge... │
│                                  │
│ Students learn not just to code, │
│ but to think algorithmically...  │
│                                  │
└──────────────────────────────────┘
```

**CSS Classes**:
- Heading: `text-3xl font-bold mb-4 flex items-center`
- Icon: `text-[#B0CB1F] mr-3`
- Text: `text-gray-700 leading-relaxed space-y-4`

---

### 3. Syllabus Section (2-Column Grid)
```
┌──────────────────────────────────────────┐
│ 🎓 What You Will Learn                   │
│ ──────────────────────────────────────── │
│                                          │
│ Comprehensive curriculum covering...    │
│                                          │
│ ┌─────────────────┐ ┌─────────────────┐ │
│ │ ✓ Programming   │ │ ✓ Database      │ │
│ │   Fundamentals  │ │   Management    │ │
│ ├─────────────────┤ ├─────────────────┤ │
│ │ ✓ Data          │ │ ✓ Operating     │ │
│ │   Structures &  │ │   Systems       │ │
│ │   Algorithms    │ │                 │ │
│ └─────────────────┘ └─────────────────┘ │
│ [More items...]                         │
│                                          │
└──────────────────────────────────────────┘
```

**CSS Classes**:
- Grid: `md:grid-cols-2 gap-4`
- Item: `flex items-start`
- Icon: `w-6 h-6 rounded-full bg-green-100 flex items-center`
- Text: `text-gray-700`

---

### 4. Career Opportunities Cards
```
┌─────────────────────────────────────────┐
│ 💼 Career Opportunities                 │
│ ──────────────────────────────────────  │
│ Explore exciting career paths...        │
│                                         │
│ ┌──────────────────┐ ┌──────────────────┐
│ │ Software         │ │ Data Analyst     │
│ │ Developer        │ │                  │
│ │ Build and        │ │ Interpret        │
│ │ maintain web...  │ │ complex data...  │
│ └──────────────────┘ └──────────────────┘
│ [More career cards...]                  │
│                                         │
└─────────────────────────────────────────┘
```

**CSS Classes**:
- Card: `bg-white rounded-xl shadow-md p-6`
- Border: `border-l-4 border-[#B0CB1F]`
- Hover: `hover:shadow-lg transition duration-300`
- Title: `font-semibold text-lg text-gray-900`

---

### 5. Sidebar (Desktop Only)
```
┌────────────────────────────┐
│ [Course Image]             │
│ ┌─────────────────────────┐│
│ └─────────────────────────┘│
│                            │
│ ┌─────────────────────────┐│
│ │ 📚 COURSE HIGHLIGHTS   ││
│ │ ──────────────────────  ││
│ │ 🕐 Duration: 3 years   ││
│ │ 🎓 Eligibility: 10+2   ││
│ │ ⭐ Accreditation: UGC   ││
│ └─────────────────────────┘│
│                            │
│ ┌─────────────────────────┐│
│ │ ✈️ APPLY NOW           ││
│ └─────────────────────────┘│
│ ┌─────────────────────────┐│
│ │ ✉️ REQUEST INFO        ││
│ └─────────────────────────┘│
│ ┌─────────────────────────┐│
│ │ HAVE QUESTIONS?        ││
│ │ Our admissions team... ││
│ │ Contact Us →           ││
│ └─────────────────────────┘│
│                            │
└────────────────────────────┘
```

**CSS Classes**:
- Container: `sticky top-24 space-y-6`
- Highlights: `bg-gradient-to-br from-[#B0CB1F] to-green-600 text-white`
- Buttons: `w-full bg-[#B0CB1F]` / `border-2 border-[#B0CB1F]`

---

### 6. Key Information Box
```
┌───────────────────────────────────────┐
│ ℹ️ Key Information                    │
│ ───────────────────────────────────── │
│                                       │
│ ┌──────────────────────────────────┐ │
│ │ Eligibility Criteria:             │ │
│ │ 10+2 with Mathematics or CS       │ │
│ └──────────────────────────────────┘ │
│                                       │
│ ┌──────────────────────────────────┐ │
│ │ Programme Duration:               │ │
│ │ 3 years (6 semesters)             │ │
│ └──────────────────────────────────┘ │
│                                       │
│ ┌──────────────────────────────────┐ │
│ │ Accreditation & Approval:         │ │
│ │ Affiliated to Bharathiar...       │ │
│ └──────────────────────────────────┘ │
│                                       │
└───────────────────────────────────────┘
```

**CSS Classes**:
- Container: `bg-gray-50 rounded-2xl p-8`
- Item: `bg-blue-50 rounded-xl p-4 border-l-4 border-blue-400`

---

### 7. Related Programmes Section
```
┌────────────────────────────────────────┐
│ EXPLORE OTHER PROGRAMMES               │
│ ──────────────────────────────────────  │
│                                        │
│ ┌─────────┐  ┌─────────┐  ┌─────────┐ │
│ │ B.Sc CS │  │ BCA     │  │ M.Sc CS │ │
│ │ Learn   │  │ Applica │  │ Postgra │ │
│ │ progr.. │  │ tion... │  │ duate.. │ │
│ └─────────┘  └─────────┘  └─────────┘ │
│                                        │
└────────────────────────────────────────┘
```

**CSS Classes**:
- Grid: `md:grid-cols-3 gap-8`
- Card: `bg-white rounded-xl p-6 shadow-md border-l-4 border-[#B0CB1F]`

---

## Color Usage Throughout

| Element | Color | Usage |
|---------|-------|-------|
| Primary Buttons | #B0CB1F | Apply Now, CTAs |
| Section Icons | #B0CB1F | Headings |
| Check Marks | #B0CB1F | Syllabus items |
| Border Accents | #B0CB1F | Left border on cards |
| Hero Gradient | #0f172a to #1e293b | Background |
| Hero Overlay | black/70 | Readability |
| Text - Dark | #111827 | Body copy |
| Text - Medium | #4b5563 | Secondary text |
| Background | #f9fafb | Page background |
| Card Background | white | Card containers |
| Hover Shadow | rgba(0,0,0,0.1) | Card hover effect |
| Info Box | #dbeafe | Light blue background |
| Success Icon | #22c55e | Green checkmarks |

---

## Responsive Behavior

### Breakpoints
- **Mobile-first** (320px): Single column
- **Tablet** (md: 768px): 2 columns
- **Desktop** (lg: 1024px): 2-3 columns, sticky sidebar
- **Large Desktop** (xl: 1280px): Enhanced spacing

### Key Changes
```
Mobile:
- Single column layout
- Images full width
- Buttons full width
- Sidebar becomes full width below main content
- Fonts slightly smaller

Tablet:
- 2-column grids for cards
- Images scaled proportionally
- Sidebar still inline
- Better spacing

Desktop:
- 2-3 column grids
- Sidebar sticky (top: 96px)
- Hero height: 40vh
- Full width hero section
```

---

## Animation & Interaction

### Hover Effects
```css
.course-card:hover {
    transform: translateY(-0.5rem);  /* Move up 8px */
    box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
    transition: all 0.3s ease;
}

.career-card:hover {
    box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
}

.sidebar-button:hover {
    background-color: #7ba81e;
    transition: background-color 0.3s;
}

.image:hover {
    transform: scale(1.05);
    transition: transform 0.3s ease;
}
```

### Focus States
- All buttons have focus rings for accessibility
- Links have underline on hover
- Color contrast ratio > 4.5:1

---

## Accessibility Features

✅ **Semantic HTML**
- Proper heading hierarchy
- `<main>` for main content
- `<section>` for content sections
- `<a>` for all links

✅ **ARIA Labels**
- Icons have descriptive text nearby
- Alt text on images
- Role attributes where needed

✅ **Color Contrast**
- All text on background > 4.5:1 ratio
- Links are underlined, not color-only
- Brand green #B0CB1F has sufficient contrast

✅ **Keyboard Navigation**
- All buttons and links are keyboard accessible
- Focus indicators visible
- Tab order is logical

✅ **Touch Targets**
- Minimum 48px × 48px touch targets
- Adequate spacing between clickables
- Large button sizes for mobile

---

## Performance Optimization

✅ **Image Handling**
- `object-cover` prevents distortion
- Proper aspect ratios maintained
- Images optimized at source

✅ **CSS**
- Tailwind CSS for efficiency
- Minimal custom CSS
- No unused styles loaded

✅ **JavaScript**
- Component renders to HTML (no JS needed)
- Static content generation
- No client-side processing

✅ **Loading**
- No images block page load
- Content loads immediately
- Optional lazy loading on scroll

---

**Page Structure Complete** ✅
