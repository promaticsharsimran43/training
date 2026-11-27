type dept = "Mechanical" | "Tech" | "Sales";
interface Employees {
    Emp_id: number,
    name: string,
    dept: dept
}
async function findEmployee(id: number): Promise<Employees | null> {
    try {
        await new Promise((resolve) => setTimeout(resolve, 500));
        if (id === 101) {
            return { Emp_id: 101, name: "DIya", dept: "Tech" };
        } else {
            return null;
        }
    } catch (error: unknown) {
        throw (error);
    }

}

async function runApp(): Promise<void> {
    const emp = await findEmployee(102);

    if (emp) {
        console.log(`${emp.name}\n ${emp.dept}`);
    } else {
        console.log("Employee not found")
    }
}

runApp();