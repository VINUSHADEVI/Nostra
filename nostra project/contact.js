var offerBar = document.querySelector(".offer-bar")

document.getElementById("offer-close").addEventListener("click",

function(){
    offerBar.style.display="none"
}
)


var sideNavMenu=document.getElementById("side-navbar-activate")
var sidenavbar = document.querySelector(".side-navbar")
sideNavMenu.addEventListener("click",function(){
    sidenavbar.style.marginLeft="0px"
})

document.getElementById("side-navbar-close").addEventListener("click",()=>{
    document.querySelector(".side-navbar").style.marginLeft = "-60%"
})

// Character counter for message textarea
const messageTextarea = document.getElementById("message");
const charCount = document.querySelector(".char-count");

if (messageTextarea && charCount) {
    messageTextarea.addEventListener("input", function() {
        const currentLength = this.value.length;
        const maxLength = 500;
        charCount.textContent = `${currentLength}/${maxLength} characters`;
        
        if (currentLength > maxLength * 0.9) {
            charCount.style.color = "#ff6b6b";
        } else {
            charCount.style.color = "rgba(255,255,255,0.6)";
        }
    });
}

// Form validation enhancement
const contactForm = document.querySelector(".contact-form form");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        // Simple form validation
        const requiredFields = this.querySelectorAll("[required]");
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = "#ff6b6b";
                isValid = false;
            } else {
                field.style.borderColor = "rgba(255,255,255,0.2)";
            }
        });
        
        if (isValid) {
            // Show success message
            const submitBtn = this.querySelector('input[type="submit"]');
            const originalText = submitBtn.value;
            submitBtn.value = "Message Sent!";
            submitBtn.style.background = "linear-gradient(45deg, #2ecc71, #27ae60)";
            
            setTimeout(() => {
                submitBtn.value = originalText;
                submitBtn.style.background = "linear-gradient(45deg, #ff6b6b, #ee5a24)";
                this.reset();
                if (charCount) charCount.textContent = "0/500 characters";
            }, 2000);
        }
    });
}








