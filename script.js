document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("postForm");
    const feed = document.getElementById("feed");

    function createCard(title, description, imageURL) {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${imageURL}">
            <h3>${title}</h3>
            <p>${description}</p>
            <span class="like-btn">₊˚⊹ ᰔ</span>
            <span class="likes">0</span> Likes
        `;

        const likeBtn = card.querySelector(".like-btn");
        const likeCounter = card.querySelector(".likes");

        let likes = 0;

        likeBtn.addEventListener("click", () => {
            if (likeBtn.classList.contains("liked")) {
                likes--;
                likeBtn.classList.remove("liked");
            } else {
                likes++;
                likeBtn.classList.add("liked");
            }
            likeCounter.textContent = likes;
        });

        return card;
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const title = document.getElementById("title").value.trim();
        const description = document.getElementById("description").value.trim();
        const imageFile = document.getElementById("image").files[0];

        if (!imageFile) return;

        const imageURL = URL.createObjectURL(imageFile);

        const card = createCard(title, description, imageURL);
        feed.prepend(card);

        form.reset();
    });
});
