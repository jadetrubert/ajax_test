const githubUserName = 'jadetrubert';

const profileAvatar = document.getElementById('profile-avatar');
const profileName = document.getElementById('profile-name');
const profileUserName = document.getElementById('profile-username');
const profileRepositories = document.getElementById('profile-repositories');
const profileFollowers = document.getElementById('profile-followers');
const profileFollowing = document.getElementById('profile-following');
const profileLink = document.getElementById('profile-link');
const profileMessage = document.getElementById('profile-message');

function fillProfileData(profileData) {
    profileAvatar.src = profileData.avatar_url;
    profileAvatar.alt = `Foto de perfil de ${profileData.login} no Github`;
    profileName.innerText = profileData.name ?? profileData.login;
    profileUserName.innerText = `@${profileData.login}`;
    profileRepositories.innerText = profileData.public_repos;
    profileFollowers.innerText = profileData.followers;
    profileFollowing.innerText = profileData.following;
    profileLink.href = profileData.html_url;
}

function showErrorMessage() {
    profileMessage.innerText = 'Nao foi possivel carregar os dados do perfil no momento.';
    profileMessage.classList.remove('hidden');
    profileName.innerText = 'Perfil indisponivel';
    profileUserName.innerText = '@erro';
    profileLink.removeAttribute('href');
}

async function getGithubProfileData() {
    try {
        const response = await fetch(`https://api.github.com/users/${githubUserName}`);

        if (!response.ok) {
            throw new Error('Ocorreu um erro ao buscar os dados da API do Github.');
        }

        const profileData = await response.json();

        fillProfileData(profileData);
    } catch (error) {
        showErrorMessage();
        console.error(error);
    }
}

getGithubProfileData();
