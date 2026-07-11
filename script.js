const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (message.length < 10) {
        alert("Message should contain at least 10 characters.");
        return;
    }

    alert("Thank you! Your message has been received successfully.");
    form.reset();
});


const testimonials = [
{
    name: "- Mr. John Geller",
    text: "Lorem ipsum dolor sit amet, ut labore commodo consequat et dolore consectetur adipisicing elit. Esse illum ad, suscipit nulla eveniet qui! Est odio nam iure ducimus!"
},

{
    name: "- Elon Musk",
    text: "Lorem ipsum dolor sit amet consectetur ut labore et dolore adipisicing elit. Quaerat commodo consequat ipsum voluptates saepe nihil ducimus in odit magnam quia ex ipsam?"
},

{
    name: "- Steve Jobs",
    text: "Lorem ipsum dolor sit ut labore et dolore amet consectetur adipisicing elit. Quae neque commodo consequat accusamus optio dolorem, itaque quisquam placeat nulla nostrum modi distinctio?"
}
];

let currentIndex = 0;
const testimonialText = document.getElementById("testimonial-text");
const testimonialName = document.getElementById("testimonial-name");

function showTestimonial(index){
    testimonialText.textContent = testimonials[index].text;
    testimonialName.textContent = testimonials[index].name;
}

function nextTestimonial(){
    currentIndex++;
    if(currentIndex >= testimonials.length){
        currentIndex = 0;
    }

    showTestimonial(currentIndex);
}

function prevTestimonial(){
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = testimonials.length - 1;
    }

    showTestimonial(currentIndex);
}

document.querySelector(".next").addEventListener("click", nextTestimonial);
document.querySelector(".prev").addEventListener("click", prevTestimonial);
showTestimonial(currentIndex);
setInterval(nextTestimonial, 5000);