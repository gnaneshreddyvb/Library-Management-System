 export const calculateFine = (dueDate) => {
    const finePerHour = 0.1;//10cent
    const today = new Date();
    if (today > dueDate) {
        const letHours = Math.ceil((today - dueDate) / (1000 * 60 * 60));
        const fine = letHours * finePerHour;
        return fine;
    }
    return 0;
 };