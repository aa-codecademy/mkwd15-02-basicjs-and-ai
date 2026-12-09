function calculateAge(birthYear, birthMonth, birthDay) {
    const today = new Date();
    const birthDate = new Date(birthYear, birthMonth - 1, birthDay);

    if (birthDate > today) {
        return "Birth date cannot be in the future";
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );
        days += previousMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    return `You are ${years} years, ${months} months and ${days} days old`;
}

const year = Number(prompt("Enter your birth year:"));
const month = Number(prompt("Enter your birth month:"));
const day = Number(prompt("Enter your birth day:"));

console.log(calculateAge(year, month, day));