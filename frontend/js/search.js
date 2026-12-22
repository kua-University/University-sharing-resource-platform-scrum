 // 1. Sample academic resources
const resources = [
    {
        title: "Introduction to Programming",
        subject: "Computer Science",
        department: "Computer Science",
        year: 1,
        category: "notes",
        description: "Lecture notes covering programming fundamentals."
    },
    {
        title: "Database Systems",
        subject: "Software Engineering",
        department: "Software Engineering",
        year: 2,
        category: "books",
        description: "Study material about database concepts and SQL."
    },
    {
        title: "Data Structures Assignment",
        subject: "Computer Science",
        department: "Computer Science",
        year: 2,
        category: "assignments",
        description: "Practice questions on stacks, queues, and linked lists."
    },
    {
        title: "Mathematics Past Exam",
        subject: "Mathematics",
        department: "Software Engineering",
        year: 1,
        category: "exams",
        description: "Previous university mathematics examination."
    },
    {
        title: "Web Development Lecture Notes",
        subject: "Software Engineering",
        department: "Software Engineering",
        year: 2,
        category: "notes",
        description: "HTML, CSS, and JavaScript learning materials."
    }
];

// 2. Get HTML elements
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

const categoryFilter = document.getElementById("categoryFilter");
const yearFilter = document.getElementById("yearFilter");
const departmentFilter = document.getElementById("departmentFilter");

const resourceList = document.getElementById("resourceList");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

// 3. Display resources on the webpage
function displayResources(items) {
    resourceList.innerHTML = "";

    resultCount.textContent = ${items.length} resource(s) found;

    noResults.hidden = items.length !== 0;

    items.forEach(resource => {
        const card = document.createElement("div");
        card.className = "resource-card";

        card.innerHTML = 
            <h3>${resource.title}</h3>
            <p><strong>Subject:</strong> ${resource.subject}</p>
            <p><strong>Department:</strong> ${resource.department}</p>
            <p><strong>Year:</strong> ${resource.year}</p>
            <span class="category">${resource.category}</span>
            <p>${resource.description}</p>
        ;

        resourceList.appendChild(card);
    });
}

// 4. Search and filter resources
function searchResources() {
    const keyword = searchInput.value.toLowerCase().trim();

    const selectedCategory = categoryFilter.value;
    const selectedYear = yearFilter.value;
    const selectedDepartment = departmentFilter.value;

    const filteredResources = resources.filter(resource => {

        const matchesKeyword =
            resource.title.toLowerCase().includes(keyword) ||
            resource.subject.toLowerCase().includes(keyword) ||
            resource.description.toLowerCase().includes(keyword) ||
            resource.department.toLowerCase().includes(keyword);

        const matchesCategory =
            selectedCategory === "all" ||
            resource.category === selectedCategory;

        const matchesYear =
            selectedYear === "all" ||
            resource.year.toString() === selectedYear;

        const matchesDepartment =
            selectedDepartment === "all" ||
            resource.department === selectedDepartment;

        return matchesKeyword &&
               matchesCategory &&
               matchesYear &&
               matchesDepartment;
    });

    displayResources(filteredResources);
}

// 5. Search when the button is clicked
searchButton.addEventListener("click", searchResources);

// 6. Search automatically while typing
searchInput.addEventListener("input", searchResources);
[12/22/2026 5:59 PM] Atlas: // 7. Filter when category changes
categoryFilter.addEventListener("change", searchResources);

// 8. Filter when academic year changes
yearFilter.addEventListener("change", searchResources);

// 9. Filter when department changes
departmentFilter.addEventListener("change", searchResources);

// 10. Display all resources when the page opens
displayResources(resources);