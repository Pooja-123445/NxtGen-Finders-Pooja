const GRAM_DATA = {
    weather: {
        current: {
            temp: "32°C",
            condition: "Sunny",
            humidity: "45%",
            wind: "12 km/h",
            icon: "wb_sunny",
            advice: "High evaporation rate today. Irrigate crops in the evening."
        },
        forecast: [
            { day: "Tomorrow", temp: "33°C", icon: "wb_sunny" },
            { day: "Wed", temp: "31°C", icon: "cloud" },
            { day: "Thu", temp: "29°C", icon: "thunderstorm" }
        ]
    },
    crops: [
        {
            name: "Wheat (Rabi)",
            soil: "Loamy",
            water: "Medium",
            duration: "120 days",
            image: "🌾",
            advice: "Ideal for winter. Requires 4-6 irrigations."
        },
        {
            name: "Rice/Paddy",
            soil: "Clay",
            water: "High",
            duration: "110 days",
            image: "🍚",
            advice: "Needs standing water. Best for heavy rainfall areas."
        },
        {
            name: "Groundnut",
            soil: "Sandy",
            water: "Low",
            duration: "100 days",
            image: "🥜",
            advice: "Drought resistant. Good for dry regions."
        },
        {
            name: "Cotton",
            soil: "Black",
            water: "Medium",
            duration: "160 days",
            image: "☁️",
            advice: "Deep roots. Needs commercial fertilizers."
        },
        {
            name: "Sugarcane",
            soil: "Loamy",
            water: "High",
            duration: "365 days",
            image: "🎋",
            advice: "Long duration crop. High profitability."
        }
    ],
    water_tips: [
        { title: "Drip Irrigation", detail: "Save 50% water by delivering drops to roots." },
        { title: "Mulching", detail: "Cover soil with straw to reduce evaporation." },
        { title: "Rainwater Harvesting", detail: "Collect rain in farm ponds for dry season." }
    ],
    schemes: [
        {
            name: "PM-Kisan Samman Nidhi",
            benefit: "₹6,000 / year",
            eligibility: "Landholding farmers",
            icon: "payments"
        },
        {
            name: "PM Fasal Bima Yojana",
            benefit: "Crop Insurance",
            eligibility: "All farmers",
            icon: "shield"
        },
        {
            name: "Kisan Credit Card (KCC)",
            benefit: "Low interest loans",
            eligibility: "Farmers, Tenant Farmers",
            icon: "credit_card"
        },
        {
            name: "Soil Health Card",
            benefit: "Soil testing report",
            eligibility: "All farmers every 3 years",
            icon: "health_and_safety"
        }
    ]
};
