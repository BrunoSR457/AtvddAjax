
document.addEventListener('DOMContentLoaded', function() {
    const nameElement = document.querySelector('#nome');
    const userElement = document.querySelector('#usuario');
    const avatarElement = document.querySelector('#avatar');
    const reposElement = document.querySelector('#repos');
    const followersElement = document.querySelector('#followers');
    const followingElement = document.querySelector('#following');
    const linkElement = document.querySelector('#link');

    fetch('https://api.github.com/users/BrunoSR457')
    .then(function(response) {
        return response.json();
        console.log(json);
    })
    .then(function (json) {
        nameElement.innerText = json.name;
        userElement.innerText = json.login;
        avatarElement.src = json.avatar_url;
        reposElement.innerText = json.public_repos;
        followersElement.innerText = json.followers;
        followingElement.innerText = json.following;
        linkElement.href = json.html_url;
    })
    .catch(function(error) {
        console.error('Erro:', error);
        alert("Usuario não encontrado");
    })
})
