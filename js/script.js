        const baseURL = 'https://jsonplaceholder.typicode.com/users';
        const responseBox = document.getElementById('responseBox');

        // Helper: Display response in the UI
        function showResponse(data) {
            responseBox.textContent = JSON.stringify(data, null, 2);
        }

        // CREATE (POST)
        document.getElementById('createBtn').addEventListener('click', () => {
            const user = {
                username: document.getElementById('userName').value,
                password: document.getElementById('password').value
            };

            fetch(baseURL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(user)
            })
                .then(res => res.json())
                .then(data => showResponse(data))
                .catch(err => showResponse(err));
        });

        // READ (GET)
        document.getElementById('getBtn').addEventListener('click', () => {
            fetch(baseURL)
                .then(res => res.json())
                .then(data => showResponse(data))
                .catch(err => showResponse(err));
        });

        // UPDATE (PUT)
        document.getElementById('updateBtn').addEventListener('click', () => {
            const updatedUser = {
                username: document.getElementById('userName').value || 'Updated User',
                password: document.getElementById('password').value || '12345'
            };

            fetch(`${baseURL}/1`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedUser)
            })
                .then(res => res.json())
                .then(data => showResponse(data))
                .catch(err => showResponse(err));
        });

        // PARTIAL UPDATE (PATCH)
        document.getElementById('patchBtn').addEventListener('click', () => {
            const patchData = { username: document.getElementById('userName').value || 'PatchedUser' };

            fetch(`${baseURL}/1`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(patchData)
            })
                .then(res => res.json())
                .then(data => showResponse(data))
                .catch(err => showResponse(err));
        });

        // DELETE
        document.getElementById('deleteBtn').addEventListener('click', () => {
            fetch(`${baseURL}/1`, { method: 'DELETE' })
                .then(res => showResponse({ message: 'User deleted successfully (fake)', status: res.status }))
                .catch(err => showResponse(err));
        });