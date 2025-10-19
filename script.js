$(document).ready(function() {
    // === Плавна поява елементів ===
    $('.fade-in').each(function(i) {
        $(this).delay(i * 200).queue(function(next){
            $(this).addClass('visible');
            next();
        });
    });

    // === Карусель ===
    let index = 0;
    const $track = $('.carousel-track');
    const $slides = $('.slide');
    const total = $slides.length;

    function updateCarousel() {
        $track.css('transform', `translateX(-${index * 100}%)`);
    }

    $('.next').click(function() {
        index = (index + 1) % total;
        updateCarousel();
    });

    $('.prev').click(function() {
        index = (index - 1 + total) % total;
        updateCarousel();
    });

    setInterval(() => {
        index = (index + 1) % total;
        updateCarousel();
    }, 5000);

    // === Меню мобільне ===
    $('#menu-btn').click(function() {
        $('#menu').toggleClass('show');
    });

    // === Календар ===
    const concerts = {
        "11": { 4: "Арена «Мовістар», Мадрид, Іспанія", 5: "Арена «Мовістар», Мадрид, Іспанія", 7: "Арена «Уніпол», Болонья, Італія",
               8: "Арена «Уніпол», Болонья, Італія", 14: "Арена «Уніпол», Болонья, Італія", 15: "Арена «Уніпол», Болонья, Італія",
               17: "Арена «Уніпол», Болонья, Італія", 18: "Арена «Уніпол», Болонья, Італія", 21: "O2, Лондон, Велика Британія",
               22: "O2, Лондон, Велика Британія", 24: "O2, Лондон, Велика Британія", 25: "O2, Лондон, Велика Британія" },
        "12": { 1: "Королівська арена, Копенгаген, Данія", 2: "Королівська арена, Копенгаген, Данія", 4: "Королівська арена, Копенгаген, Данія",
               5: "Королівська арена, Копенгаген, Данія", 8: "Uber Arena, Berlin, Germany", 9: "Uber Arena, Берлін, Німеччина",
               11: "Uber Arena, Берлін, Німеччина", 12: "Uber Arena, Берлін, Німеччина" }
    };

    const monthNames = ["Січень","Лютий","Березень","Квітень","Травень","Червень",
                        "Липень","Серпень","Вересень","Жовтень","Листопад","Грудень"];

    let currentMonth = 10; // Листопад
    let currentYear = 2025;

    function generateCalendar(month, year) {
        const $calendar = $("#calendar");
        $calendar.empty();

        let firstDay = new Date(year, month, 1).getDay();
        firstDay = firstDay === 0 ? 6 : firstDay - 1; // понеділок = 0
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        $("#monthYear").text(`${monthNames[month]} ${year}`);

        for(let i = 0; i < firstDay; i++) $calendar.append($("<div></div>"));

        for(let day = 1; day <= daysInMonth; day++) {
            const $dayEl = $("<div></div>").text(day);
            let monthKey = (month + 1).toString();
            if(concerts[monthKey] && concerts[monthKey][day]){
                $dayEl.addClass('concert').attr('data-info', concerts[monthKey][day]);
            }
            $calendar.append($dayEl);
        }
    }

    generateCalendar(currentMonth, currentYear);

    $('#prevMonth').click(function() {
        currentMonth--;
        if(currentMonth < 0){ currentMonth = 11; currentYear--; }
        generateCalendar(currentMonth, currentYear);
    });

    $('#nextMonth').click(function() {
        currentMonth++;
        if(currentMonth > 11){ currentMonth = 0; currentYear++; }
        generateCalendar(currentMonth, currentYear);
    });
});