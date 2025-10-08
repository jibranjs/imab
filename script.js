const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');

// login form event listener
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const employeeId = document.getElementById('employeeId').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch('http://localhost:5000/auth', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                employeeId: employeeId,
                password: password
            })
        });
        if (response.status === 200) {
            const employeeData = await response.json();
            localStorage.setItem('employeeData', JSON.stringify(employeeData));
            window.location.href = 'details.html';
        } else {
            errorMessage.textContent = 'Invalid employee ID or password';
            errorMessage.classList.remove('hidden');
        }
    } catch (error) {
        errorMessage.textContent = 'Server error. Please try again later.';
        errorMessage.classList.remove('hidden');
    }
});

// reset button event listener
if (document.getElementById('resetButton')) {
    const resetButton = document.getElementById('resetButton');
    resetButton.addEventListener('click', () => {
        localStorage.removeItem('employeeData'); 
        errorMessage.classList.add('hidden');
        window.location.href = 'login.html';
    });
} 
