// Configuration
const seatMap = document.getElementById('seat-map');
const movieSelect = document.getElementById('movie-select');
const total = document.getElementById('total');
const count = document.getElementById('count');

let selectedSeats = [];
let userData = {};

// 1. Initialize Seats (8x6 Grid)
function initSeats() {
    for (let i = 1; i <= 48; i++) {
        const seat = document.createElement('div');
        seat.classList.add('seat');
        
        // Randomly "occupy" some seats for realism
        if (Math.random() > 0.8) seat.classList.add('occupied');

        seat.addEventListener('click', () => {
            if (!seat.classList.contains('occupied')) {
                seat.classList.toggle('selected');
                updateSelection();
            }
        });
        seatMap.appendChild(seat);
    }
}

// 2. Validation
function validateAndNext() {
    const name = document.getElementById('username').value;
    const mobile = document.getElementById('mobile').value;
    const email = document.getElementById('email').value;
    const errorMsg = document.getElementById('error-msg');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;

    if (name.length < 3) {
        errorMsg.innerText = "Please enter a valid name.";
        return;
    }
    if (!phoneRegex.test(mobile)) {
        errorMsg.innerText = "Enter a valid 10-digit mobile number.";
        return;
    }
    if (!emailRegex.test(email)) {
        errorMsg.innerText = "Enter a valid email address.";
        return;
    }

    userData = { name, mobile, email };
    document.getElementById('step-1').classList.add('hidden');
    document.getElementById('step-2').classList.remove('hidden');
    initSeats();
}

// 3. Update Price & Count
function updateSelection() {
    const selected = document.querySelectorAll('.seat.selected');
    selectedSeats = [...selected];
    const seatCount = selected.length;
    
    count.innerText = seatCount;
    total.innerText = seatCount * movieSelect.value;
}

// 4. Show Summary
function showConfirmation() {
    if (selectedSeats.length === 0) {
        alert("Please select at least one seat.");
        return;
    }

    const movieName = movieSelect.options[movieSelect.selectedIndex].text.split(' (')[0];
    const time = document.getElementById('time-select').value;
    
    document.getElementById('step-2').classList.add('hidden');
    document.getElementById('step-3').classList.remove('hidden');

    document.getElementById('summary-content').innerHTML = `
        <p><strong>Name:</strong> ${userData.name}</p>
        <p><strong>Movie:</strong> ${movieName}</p>
        <p><strong>Showtime:</strong> ${time}</p>
        <p><strong>Seats:</strong> ${selectedSeats.length}</p>
        <p><strong>Total Cost:</strong> $${total.innerText}</p>
        <p>A confirmation has been sent to ${userData.email}</p>
    `;
}