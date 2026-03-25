export function renderRepos(container, repos) {
  container.innerHTML = repos.map(repo => `
    <div class="repo">
      
      <div class="repo-header">
        <img src="${repo.owner.avatar_url}" alt="${repo.owner.login}" />
        <div>
          <h3>${repo.name}</h3>
          <p class="owner">${repo.owner.login}</p>
        </div>
      </div>

      <p class="desc">
        ${repo.description || "No description available"}
      </p>

      <div class="repo-footer">
        <span>⭐ ${repo.stargazers_count}</span>
        <a href="${repo.html_url}" target="_blank">View Repo</a>
      </div>

    </div>
  `).join("");
}