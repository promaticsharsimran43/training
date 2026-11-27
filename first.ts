type department = "Engineering" | "Hotel Management " | "Pharmacy";

interface Project_Management {
    Assignee_Name: string;
    readonly Project_ticket: number;
    Title: string;
    Department: department;
    readonly timestamp: Date;
}

function generateTicket(ticket: Project_Management): void {
    console.log(`[${ticket.Project_ticket}]: ${ticket.Title}, ${ticket.Department}`);
    console.log(`${ticket.Assignee_Name}\n ${ticket.timestamp}`);
}
generateTicket({
    Assignee_Name: "Divya_Singh",
    Project_ticket: 456001,
    Title: "Machine Learning",
    Department: "Engineering",
    timestamp: new Date()
});




