async function fetchUsers() {
    const ids = [1, 2, 3, 4, 5];

    for (const id of ids) {
        let res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        let data = await res.json();

        console.log(id + ":", data.name);
    }

    console.log("All users done!");
}

fetchUsers();