function main() {
    console.log("Website started!");
    showSection("home");
}
document.addEventListener("DOMContentLoaded", main);

// HOME DATA
const homeData = {
    name: "Keera Newcomer",
    about: "I am a freshman at SEMO, majoring in Cybersecurity. I am involved at SEMO, such as, Tri Sigma, Iota Chi, Alpha Kappa Psi, and the Red Cross Club. I hold the social media manager position in Tri Sigma, and two Executive Positions, Treasurer and Marketing, in the Red Cross Club. I hope to hold more leadership positions in my time at SEMO. As well as, pursuing my degree and minor in Spanish.",
    hobbies: ["Sorority", "Tennis", "Shopping"],
    blogs: ["How I learned JavaScript", "My favorite website"],
    images: [{ url: "myfam.jpeg" }, { url: "s1.jpeg" }]
};

// Courses (at least 10)
const courses = [
    { name: "Web Development", learned: ["HTML", "CSS", "JavaScript"] },
    { name: "Spanish 200", learned: ["Grammar", "Vocabulary", "Conversation"] },
    { name: "English 140", learned: ["Writing", "Literature", "Research"] },
    { name: "Computer Science 101", learned: ["Programming Basics", "Data Structures", "Algorithms"] },
    { name: "Statistics", learned: ["Data Analysis", "Probability", "Statistical Software"] },
    { name: "Speech 101", learned: ["Public Speaking", "Presentation Skills", "Communication"] },
    { name: "Introduction to Computer Programming", learned: ["Python", "Problem Solving", "Software Development"] },
    { name: "Discrete Structures", learned: ["Logic", "Set Theory", "Graph Theory"] },
    { name: "PreCalculus Algebra", learned: ["Functions", "Trigonometry", "Complex Numbers"] },
    { name: "PreCalculus Trigonometry", learned: ["Trigonometric Functions", "Identities", "Equations"] }
];

// Projects
const projects = [
    {
        title: "Portfolio Website",
        logo: "https://example.com/logo1.png",
        description: "A personal portfolio website to showcase my projects and skills.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/yourusername/portfolio"
    }
];

// CONTACT
const contact = {
    email: "kanewcomer1s@semo.edu",
    github: "https://github.com/yourusername",
    linkedin: "https://www.linkedin.com/in/yourprofile/"
};

function showSection(section) {
    const content = document.getElementById("content");


    if (section === "home") {
        content.innerHTML = `
            <section>
                <h1>${homeData.name}</h1>
                <p class="about">${homeData.about}</p>

                <h2>Hobbies</h2>
                <ul>
                    ${homeData.hobbies.map(hobby => `<li>${hobby}</li>`).join("")}
                </ul>

                <h2>Blogs</h2>
                <ul>
                    ${homeData.blogs.map(blog => `<li>${blog}</li>`).join("")}
                </ul>

                <h2>Gallery</h2>
                ${homeData.images.map(image => `<img src="${image.url}" alt="Image">`).join("")}
            </section>
        `;   
    }

    else if (section === "courses") {
        content.innerHTML = `
            <section>
                <h1>Courses</h1>
                ${courses.map(course => `
                    <div class="card">
                        <h2>${course.name}</h2>
                        <ul>
                            ${course.learned.map(item => `<li>${item}</li>`).join("")}
                        </ul>
                    </div>
                `).join("")}
            </section>
        `;
    }

    else if (section === "projects") {
        content.innerHTML = `
            <section>
                <h1>Projects</h1>
                ${projects.map(project => `
                    <div class="card">
                        <h2>${project.title}</h2>
                        <img src="${project.logo}" alt="${project.title} Logo">
                        <p>${project.description}</p>
                        <p><b>Tech:</b> ${project.tech.join(", ")}</p>
                        <a href="${project.github}" target="_blank">GitHub</a>
                    </div>
                `).join("")}
            </section>
        `;
    } 

    else if (section === "contact") {
        content.innerHTML = `
            <section>
                <h1>Contact</h1>
                <p>Email: ${contact.email}</p>
                <p>Phone: ${contact.phone|| "Not provided"}</p>
                <p><a href="${contact.github}">GitHub</a></p>
                <p><a href="${contact.linkedin}">LinkedIn</a></p>

                <h2>Contact Form</h2>
                <form onsubmit="return validateForm()">
                    <input type="text" id="name" placeholder="Your Name" required>
                    <input type="number" id="age" placeholder="Your Age" required>
                    <input type="text" id="address" placeholder="Your Address" required>
                    <button type="submit">Submit</button>
                </form>
            </section>
        `;
    } 
}     

function validateForm() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;

    if (name === "" || age === "") {
        alert("Please fill out all fields.");
        return false;
    }

    if (age < 1) {
        alert("Invalid age.");
        return false;
    }
    alert("Form submitted successfully!");
    return true;
}