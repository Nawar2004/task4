function predictAge() {
    const name = document.getElementById('nameInput').value.trim();
    const result = document.getElementById('result');

    if (!name) {
        alert("Please enter your name 😘");
        return;
    }

    fetch(`https://api.agify.io/?name=${name}`)
        .then(response => response.json())
        .then(data => {
            let emoji = "";
            let color = "";
            let borderColor = "";

            if (data.age < 20) {
                emoji = "🟢";    
                color = "#2ecc71";  
                borderColor = "#27ae60";
            } else if (data.age <= 50) {
                emoji = "🔶";    
                color = "#e67e22"; 
                borderColor = "#d35400";
            } else {
                emoji = "🟣";       
                color = "#8e44ad";  
                borderColor = "#71368a";
            }

            
            result.textContent = `Name: ${data.name}, Predicted Age: ${data.age} ${emoji}`;
            result.style.color = color;
            result.style.border = `2px solid ${borderColor}`;
            
    
            result.style.opacity = "1";
        })
        .catch(error => {
            result.textContent = "An error occurred 😢 Please try again.";
            console.error(error);
        });
}
