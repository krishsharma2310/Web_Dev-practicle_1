async function fetchUser() {
    const output = document.getElementById('output');
    output.textContent = 'Loading...';
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) throw new Error('Could not fetch data');

        const users = await response.json();

        output.innerHTML = '<h2>User List</h2>' + '<ul>' + users.map(user => `  <li>${user.name}
            <br/>
            Email: ${user.email} </li> `).join('') + '</ul>';
    } 
    
    catch (error) {
        output.textContent = 'Error: ' + error.message;
    }
}

document.getElementById('fetchBtn').addEventListener('click', fetchUser);
