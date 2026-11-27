type dept = (level: "engg" | "pharmacy", message: string) => void;
const func: dept = (level, message) => {
    console.log(`[${level}: ${message}]`);
}

func("engg", "Session started");