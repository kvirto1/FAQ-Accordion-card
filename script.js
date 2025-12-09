const spans = document.getElementsByTagName("span")

for (let span of spans){

    span.addEventListener("mouseover", () => {
        span.style.color = "red";
        span.style.cursor = "pointer";
        
    });
    
    span.addEventListener("mouseout", () => {
        span.style.color = "black";
    });
}