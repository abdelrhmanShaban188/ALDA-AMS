const portfolioData = {
    personalInfo: {
        name: "Aldar Engineering Office",
        title: "Construction & Engineering BIM Solutions",
        email: "abdelrhman.mohamedshaban@gmail.com",
        phone: "+201018736140",
        location: "Cairo, Egypt",
        linkedIn: "https://www.linkedin.com/in/abdelrhman-shaban-/",
        about: `Aldar Engineering Office is a premier construction and engineering firm specializing in complex infrastructure, healthcare, and commercial projects. 
        We leverage cutting-edge BIM technology and automation to deliver high-precision engineering solutions. <br><br>
        <strong>Our Expertise:</strong> We bridge the gap between design and construction through advanced BIM coordination, 
        custom Revit API development, and comprehensive electrical systems design. Our mission is to optimize construction workflows 
        and ensure multidisciplinary excellence in every project we execute.`
    },
    skills: [
        "Construction Management", "Electrical Engineering", "BIM Automation (C#)", "Revit API", "Navisworks Coordination", "Shop Drawings", "Project Management", "Site Supervision", "Dialux Evo", "ETAP", "Power Systems"
    ],
    categories: [
        { id: "all", name: "All Projects" },
        { id: "bim", name: "Construction Projects" },
        { id: "services", name: "Engineering Services" }
    ],
    services: [
        {
            id: "s1",
            category: "services",
            title: "Integrated BIM Management",
            details: "End-to-end BIM management for large-scale construction. We handle multidisciplinary coordination, clash resolution, and 4D/5D BIM integration to ensure projects stay on schedule and within budget.",
            icon: "BIM",
            faIcon: "fa-cubes",
            technologies: ["Navisworks", "Revit", "Project Management"]
        },
        {
            id: "s2",
            category: "services",
            title: "Electrical Engineering & Design",
            details: "Comprehensive design and engineering for power, lighting, and low-current systems. We provide expert consultancy and technical design that adheres to international safety and quality standards.",
            icon: "Design",
            faIcon: "fa-bolt",
            technologies: ["Electrical Design", "ETAP", "Dialux"]
        },
        {
            id: "s3",
            category: "services",
            title: "BIM Automation & Custom Solutions",
            details: "Developing proprietary tools and Revit add-ins to automate complex engineering tasks. Our custom software solutions reduce manual errors and accelerate the construction documentation process.",
            icon: "Tech",
            faIcon: "fa-code",
            technologies: ["C#", ".NET", "Revit API", "Automation"]
        },
        {
            id: "s4",
            category: "services",
            title: "Construction Documentation & Shop Drawings",
            details: "Producing high-fidelity, construction-ready shop drawings. Our documentation ensures seamless communication between design teams and site execution, minimizing rework and material waste.",
            icon: "Construction",
            faIcon: "fa-drafting-pencil",
            technologies: ["Shop Drawings", "AutoCAD", "Standards Compliance"]
        }
    ],
    projects: [
        {
            id: 1,
            category: "bim",
            title: "SIX FLAGS-QIDDIYA",
            location: "KSA",
            consultant: "ATKINSREALIS (SNC-LAVALIN)",
            area: "320,000 SQM",
            details: "Major entertainment complex construction. Leading electrical BIM modeling and coordination for 28 distinct rides and infrastructure elements.",
            image: "assets/images/6F.png",
            technologies: ["Construction", "Electrical", "BIM"]
        },
        {
            id: 2,
            category: "bim",
            title: "MOTOR SPEED PARK TRACK",
            location: "KSA",
            consultant: "WSP / TILKE ENGINEERS",
            area: "310,000 SQM",
            details: "FIA Grade 1 Racing Circuit construction. Engineering and BIM modeling for high-performance track lighting and support facilities.",
            image: "assets/images/SPB.png",
            technologies: ["Infrastructure", "BIM", "Engineering"]
        },
        {
            id: 3,
            category: "bim",
            title: "HOUSE OF AL SAUD - DIRIYAH GATE",
            location: "KSA",
            consultant: "FOSTER AND PARTNERS",
            area: "25,000 SQM",
            details: "Heritage landmark construction. Providing high-end BIM coordination for complex architectural lighting and integrated electrical systems.",
            image: "assets/images/hoas.png",
            technologies: ["BIM", "Coordination", "Architecture"]
        },
        {
            id: 4,
            category: "bim",
            title: "ADNOC BU HASA INDUSTRIAL PROJECT",
            location: "UAE",
            consultant: "DORSCHE GRUPPE / CH2M",
            details: "Industrial oil & gas facility engineering. Site-wide BIM coordination and industrial electrical system design for critical infrastructure.",
            image: "assets/images/04.PNG",
            technologies: ["Industrial", "BIM", "Oil & Gas"]
        },
        {
            id: 5,
            category: "bim",
            title: "QIDDIYA WATER PARK HOTEL",
            location: "KSA",
            consultant: "DSA ARCHITECTS",
            details: "Luxury hospitality construction. Electrical systems engineering and BIM modeling for integrated resort facilities.",
            image: "assets/images/02.png",
            technologies: ["Hospitality", "BIM", "Electrical"]
        },
        {
            id: 6,
            category: "bim",
            title: "SOLIMAN FAKEEH HOSPITAL",
            location: "KSA",
            area: "Healthcare",
            details: "Specialized healthcare facility construction. Expert BIM modeling for life-safety systems and advanced medical equipment power distribution.",
            image: "assets/images/03.png",
            technologies: ["Healthcare", "BIM", "Safety"]
        },
        {
            id: 7,
            category: "bim",
            title: "UHAUD ROFIDA HOTEL",
            location: "KSA",
            area: "Hospitality",
            details: "Hotel expansion and engineering. Electrical BIM modeling focusing on guest comfort systems and energy-efficient lighting design.",
            image: "assets/images/placeholder.png",
            technologies: ["Hospitality", "BIM", "Engineering"]
        }
    ]
};
