document.addEventListener('DOMContentLoaded', () => {
    const userListDiv = document.getElementById('user-list');
    const loadingMessage = document.getElementById('loading-message');
    const errorMessage = document.getElementById('error-message');

    const API_URL = 'https://fakestoreapi.com/users?limit=2';

    async function fetchUsers() {
        loadingMessage.style.display = 'block'; 
        errorMessage.textContent = ''; 

        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
               throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const users = await response.json();

            if (users.length === 0) {
                userListDiv.innerHTML = '<p>No user data found.</p>';
                return;
            }

            loadingMessage.style.display = 'none';
            userListDiv.innerHTML = ''; 

            users.forEach(user => {
                const userCard = document.createElement('div');
                userCard.classList.add('user-card');

                const usernameElem = document.createElement('h3');
                usernameElem.textContent = `Username: ${user.username}`;

                const emailElem = document.createElement('p');
                emailElem.textContent = `Email: ${user.email}`;

                userCard.appendChild(usernameElem);
                userCard.appendChild(emailElem);
                userListDiv.appendChild(userCard);
            });

        } catch (error) {
            console.error('Error fetching user data:', error);
            loadingMessage.style.display = 'none';
            errorMessage.textContent = `Failed to load user data. ${error.message}`; 
        }
    }

    fetchUsers();
});
