// Avengers: Doomsday Release Date
const targetDate = new Date("December 18, 2026 00:00:00").getTime();

const timer = setInterval(() => {
    const now = new Date();
    const distance = targetDate - now.getTime();

    if (distance <= 0) {
        clearInterval(timer);
        ["months", "days", "hours", "minutes", "seconds"].forEach(id => {
            document.getElementById(id).innerHTML = "00";
        });
        return;
    }

    // MONTH calculation (calendar-accurate)
    let months =
        (new Date(targetDate).getFullYear() - now.getFullYear()) * 12 +
        (new Date(targetDate).getMonth() - now.getMonth());

    let tempDate = new Date(now);
    tempDate.setMonth(tempDate.getMonth() + months);

    if (tempDate > new Date(targetDate)) {
        months--;
        tempDate.setMonth(tempDate.getMonth() - 1);
    }

    const days = Math.floor((new Date(targetDate) - tempDate) / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("months").innerHTML = String(months).padStart(2, "0");
    document.getElementById("days").innerHTML = String(days).padStart(2, "0");
    document.getElementById("hours").innerHTML = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerHTML = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerHTML = String(seconds).padStart(2, "0");

}, 1000);
