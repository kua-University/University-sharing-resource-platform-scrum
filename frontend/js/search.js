// 1. Sample academic resources
const resources = [
    {
        title: "Introduction to Programming",
        subject: "Computer Science",
        category: "notes",
        description: "Lecture notes covering programming fundamentals."
    },

    {
        title: "Database Systems",
        subject: "Software Engineering",
        category: "books",
        description: "Study material about database concepts and SQL."
    },

    {
        title: "Data Structures Assignment",
        subject: "Computer Science",
        category: "assignments",
        description: "Practice questions on stacks, queues, and linked lists."
    },

    {
        title: "Mathematics Past Exam",
        subject: "Mathematics",
        category: "exams",
        description: "Previous university mathematics examination."
    },

    {
        title: "Web Development Lecture Notes",
        subject: "Software Engineering",
        category: "notes",
        description: "HTML, CSS, and JavaScript learning materials."
    }
];


// 2. Get HTML elements
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const categoryFilter = document.getElementById("categoryFilter");

const resourceList = document.getElementById("resourceList");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");


// 3. Display resources on the webpage
function displayResources(items) {

    // Clear previous results
    resourceList.innerHTML = "";

    // Display the number of results
    resultCount.textContent = ${items.length} resource(s) found;

    // Show or hide the no-results message
    noResults.hidden = items.length !== 0;

    // Display each resource
    items.forEach(resource => {

        const card = document.createElement("div");

        card.className = "resource-card";

        card.innerHTML = 
            <h3>${resource.title}</h3>
            <p><strong>Subject:</strong> ${resource.subject}</p>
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

    const filteredResources = resources.filter(resource => {

        // Check whether the keyword matches
        const matchesKeyword =
            resource.title.toLowerCase().includes(keyword) ||
            resource.subject.toLowerCase().includes(keyword) ||
            resource.description.toLowerCase().includes(keyword);

        // Check the selected category
        const matchesCategory =
            selectedCategory === "all" ||
            resource.category === selectedCategory;

        return matchesKeyword && matchesCategory;

    });

    // Display matching resources
    displayResources(filteredResources);
}


// 5. Search when the button is clicked
searchButton.addEventListener("click", searchResources);


// 6. Search automatically while typing
searchInput.addEventListener("input", searchResources);


// 7. Filter when the category changes
categoryFilter.addEventListener("change", searchResources);


// 8. Display all resources when the page opens
displayResources(resources);