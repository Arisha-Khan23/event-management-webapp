let events = [{
        name: "Tech Conference",
        date: "2026-07-15",
        description: "Annual technology meetup."
    },
    {
        name: "Music Festival",
        date: "2026-05-01",
        description: "Live performances."
    }
];

const eventsContainer = document.getElementById("eventsContainer");
const form = document.getElementById("eventForm");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

function displayEvents(eventList = events) {

    eventsContainer.innerHTML = "";

    eventList.sort((a, b) => new Date(a.date) - new Date(b.date));

    eventList.forEach((event, index) => {

        const card = document.createElement("div");
        card.classList.add("event-card");

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (new Date(event.date) < today) {
            card.classList.add("past");
        } else {
            card.classList.add("upcoming");
        }

        card.innerHTML = `
            <h3>🎉 ${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button class="delete-btn">Delete</button>
        `;

        card.querySelector(".delete-btn").addEventListener("click", () => {
            const originalIndex = events.indexOf(event);

            if (originalIndex !== -1) {
                events.splice(originalIndex, 1);
                displayEvents();
            }
        });

        eventsContainer.appendChild(card);
    });
}

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value.trim();

    if (!name || !date || !description) {
        warning.textContent = "Please fill in all fields.";
        return;
    }

    warning.textContent = "";

    events.push({
        name,
        date,
        description
    });

    displayEvents();

    form.reset();
});

searchInput.addEventListener("input", function() {

    const value = searchInput.value.toLowerCase();

    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(value) ||
        event.date.includes(value)
    );

    displayEvents(filtered);
});

displayEvents();