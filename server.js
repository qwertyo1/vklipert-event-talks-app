const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Placeholder talk data
const talks = [
    {
        id: 1,
        title: "The Future of PHP in 2005",
        speakers: ["John 'Webmaster' Smith"],
        categories: ["Backend", "Legacy", "PHP"],
        startTime: "10:00 AM",
        endTime: "11:00 AM",
        description: "Explore how PHP 5 will revolutionize the web with its new object-oriented features! Very powerful!"
    },
    {
        id: 2,
        title: "Flash Animation: The Only Way to Web",
        speakers: ["Sarah 'Vector' Jones", "Dave 'Tween' Miller"],
        categories: ["Frontend", "Design", "Flash"],
        startTime: "11:10 AM",
        endTime: "12:10 PM",
        description: "Why use static HTML when you can have 5MB loading screens and cool music? A masterclass in ActionScript."
    },
    {
        id: 3,
        title: "Mastering <blink> and <marquee>",
        speakers: ["Dr. Ann Oying"],
        categories: ["HTML", "UX"],
        startTime: "12:20 PM",
        endTime: "1:20 PM",
        description: "Capture user attention by making your text move and disappear randomly. The peak of accessibility."
    },
    {
        id: "lunch",
        title: "LUNCH BREAK (PIZZA & SODA)",
        speakers: [],
        categories: ["Food"],
        startTime: "1:20 PM",
        endTime: "2:20 PM",
        description: "Free pizza in the main lobby. Please don't spill on the CRT monitors."
    },
    {
        id: 4,
        title: "Building Your First Geocities Page",
        speakers: ["Kevin 'Under Construction' Lee"],
        categories: ["Web Design", "Hosting"],
        startTime: "2:30 PM",
        endTime: "3:30 PM",
        description: "GIF backgrounds, hit counters, and auto-playing MIDI files. Everything you need for a professional presence."
    },
    {
        id: 5,
        title: "AJAX: The Mystery of the XML",
        speakers: ["Alice 'Async' Wonder"],
        categories: ["JavaScript", "Modern"],
        startTime: "3:40 PM",
        endTime: "4:40 PM",
        description: "What if you could update a page *without* refreshing it? Pure magic. Is it the future?"
    },
    {
        id: 6,
        title: "Closing Keynote: 56k Modem Optimization",
        speakers: ["Bob 'Handshake' Wilson"],
        categories: ["Networking", "Performance"],
        startTime: "4:50 PM",
        endTime: "5:50 PM",
        description: "Squeeze every bit out of your connection. How to download a JPG in under 3 minutes."
    }
];

app.use(express.static('public'));

app.get('/api/talks', (req, res) => {
    res.json(talks);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`The 2000s are back!`);
});
