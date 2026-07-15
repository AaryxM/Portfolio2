"""Seed Aarya Mahajan's real portfolio data into the SQLite database."""
from .database import SessionLocal
from .models import Project, Skill, Experience


PROJECTS = [
    {
        "title": "E-Commerce System",
        "description": "Full-stack e-commerce application with product listings, shopping cart, and checkout functionality. Focus: user experience and clean UI design.",
        "long_description": (
            "Built a complete e-commerce web application from scratch using HTML, CSS, and JavaScript. "
            "Features include a dynamic product catalogue with search and filter, a persistent shopping cart "
            "with quantity management, and a clean checkout UI with order confirmation. "
            "The design prioritises usability — clear hierarchy, fast interactions, and a layout that guides "
            "the user from browsing to buying without friction."
        ),
        "tech_stack": ["HTML", "CSS", "JavaScript", "Full-Stack", "UI/UX"],
        "github_url": "https://github.com/[GITHUB_USERNAME]/ecommerce-system",
        "demo_url": None,
        "featured": 1,
    },
    {
        "title": "Netflix Clone",
        "description": "Streaming platform clone with responsive design, dynamic content rendering, and user authentication.",
        "long_description": (
            "A React-based streaming platform clone that replicates the Netflix browsing experience. "
            "Features include dynamic content rendering via API integration, fully responsive carousels and "
            "category rows, and user authentication flow. "
            "The main challenge was replicating Netflix's fluid UI performance across all screen sizes "
            "while keeping the code maintainable and readable."
        ),
        "tech_stack": ["React", "API Integration", "Responsive Design", "Authentication", "JavaScript"],
        "github_url": "https://github.com/[GITHUB_USERNAME]/netflix-clone",
        "demo_url": None,
        "featured": 1,
    },
    {
        "title": "Civic Hazard Reporting App",
        "description": "Web app for reporting community hazards with structured workflows and civic engagement focus.",
        "long_description": (
            "A civic-tech web application for reporting local hazards — potholes, broken infrastructure, "
            "safety issues. The design goal was speed: make it fast enough that a bystander actually "
            "reports the issue in the field, not after they get home. "
            "Includes a structured submission workflow, location-based reporting, and a dashboard for "
            "viewing community issues. Built with usability-first thinking."
        ),
        "tech_stack": ["Web App", "UX Design", "Civic Tech", "JavaScript", "HTML", "CSS"],
        "github_url": "https://github.com/[GITHUB_USERNAME]/civic-hazard-app",
        "demo_url": None,
        "featured": 0,
    },
    {
        "title": "AR Finger-Tracking & Drawing",
        "description": "Computer-vision-powered AR tools using OpenCV and MediaPipe for real-time gesture-based drawing in the webcam feed.",
        "long_description": (
            "Built AR gesture-based drawing tools using OpenCV and MediaPipe's hand landmark detection. "
            "The prototype detects finger positions in real-time from a webcam feed and maps them to "
            "on-screen drawing actions — enabling gesture-controlled brushstrokes without touching a screen. "
            "The main technical challenge was stabilising MediaPipe's hand landmarks at 30fps to feel "
            "like actual drawing rather than a laggy tracker. "
            "Multiple brush modes can be triggered by different finger gestures."
        ),
        "tech_stack": ["OpenCV", "MediaPipe", "Computer Vision", "AR", "Python"],
        "github_url": "https://github.com/[GITHUB_USERNAME]/ar-finger-drawing",
        "demo_url": None,
        "featured": 1,
    },
]

SKILLS = [
    # Frontend & Web
    {"name": "HTML",        "category": "Frontend", "level": 72},
    {"name": "CSS",         "category": "Frontend", "level": 70},
    {"name": "JavaScript",  "category": "Frontend", "level": 65},
    {"name": "React",       "category": "Frontend", "level": 40},
    # Computer Vision & AR
    {"name": "OpenCV",       "category": "CV_AR", "level": 40},
    {"name": "MediaPipe",    "category": "CV_AR", "level": 38},
    {"name": "AR Prototyping","category": "CV_AR", "level": 35},
    # Programming
    {"name": "JavaScript",  "category": "ML_AI", "level": 65},
    {"name": "Java",         "category": "ML_AI", "level": 45},
    {"name": "Python",       "category": "ML_AI", "level": 42},
    # Design
    {"name": "Poster Design",      "category": "Design", "level": 70},
    {"name": "Flyer Design",       "category": "Design", "level": 70},
    {"name": "Visual Communication","category": "Design", "level": 68},
    {"name": "German A1",          "category": "Design", "level": 35},
]

EXPERIENCE = [
    {
        "title": "[DEGREE] in [FIELD]",
        "organization": "[INSTITUTION]",
        "type": "research",
        "start_date": "[START YEAR]",
        "end_date": "[END YEAR]",
        "description": (
            "Studying computer science while building real projects alongside coursework — "
            "full-stack web apps, computer vision prototypes, and creative design work."
        ),
        "location": "India",
    },
    {
        "title": "Creative Coordinator",
        "organization": "[CLUB / ORGANIZATION NAME]",
        "type": "workshop",
        "start_date": "[START DATE]",
        "end_date": "[END DATE]",
        "description": (
            "Designed posters and flyers, scripted testimonials, and coordinated creative output "
            "for club events and campaigns. Applied visual communication skills in a real collaborative setting."
        ),
        "location": "[LOCATION]",
    },
    {
        "title": "AR Finger-Tracking Prototypes",
        "organization": "Self-Directed",
        "type": "research",
        "start_date": "[DATE]",
        "end_date": None,
        "description": (
            "Built AR gesture-based drawing tools using OpenCV and MediaPipe — real-time hand landmark "
            "detection enabling gesture-controlled drawing directly in a webcam feed."
        ),
        "location": "Remote",
    },
    {
        "title": "German A1 Certification",
        "organization": "Self-Directed Study",
        "type": "workshop",
        "start_date": "[YEAR]",
        "end_date": None,
        "description": (
            "Earned A1 certification in German through self-directed study — demonstrating cross-cultural "
            "curiosity and consistent follow-through on self-set learning goals."
        ),
        "location": "Remote",
    },
]


def seed():
    db = SessionLocal()
    try:
        if db.query(Project).count() == 0:
            db.add_all([Project(**p) for p in PROJECTS])

        if db.query(Skill).count() == 0:
            db.add_all([Skill(**s) for s in SKILLS])

        if db.query(Experience).count() == 0:
            db.add_all([Experience(**e) for e in EXPERIENCE])

        db.commit()
        print("[OK] Database seeded with Aarya Mahajan's portfolio data")
    finally:
        db.close()
