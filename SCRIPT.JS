// Smooth Scroll (optional upgrade)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    });
});

// Form Alert
document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Message Sent Successfully!");
});