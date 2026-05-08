/* système du drag and drop */


    const items = document.querySelectorAll('.item');
    const tiers = document.querySelectorAll('.tier');

    let dragged = null;

    items.forEach(item => {
        item.addEventListener('dragstart', () => {
        dragged = item;
        });
    });

    tiers.forEach(tier => {
        tier.addEventListener('dragover', (e) => {
        e.preventDefault();
        });

        tier.addEventListener('drop', () => {
        tier.appendChild(dragged);
        });
    });

    const box = document.getElementById('items');

    box.addEventListener('dragover', (e) => {
        e.preventDefault();
    });

    box.addEventListener('drop', () => {
        box.appendChild(dragged);
    });

/* système pour ajouter des images*/

const upload = document.getElementById("imageUpload");
const itemsBox = document.getElementById("items");

upload.addEventListener("change", function () {
    const files = Array.from(this.files);

    files.forEach(file => {
        const reader = new FileReader();

        reader.onload = function (e) {
            const item = document.createElement("div");
            item.classList.add("item");
            item.setAttribute("draggable", "true");

            const img = document.createElement("img");
            img.src = e.target.result;

            item.appendChild(img);
            itemsBox.appendChild(item);

            // pour le rendre bougeable
            item.addEventListener("dragstart", () => {
                dragged = item;
            });
        };

        reader.readAsDataURL(file);
    });
});

/* La c'est pour retirer les images */

document.addEventListener("contextmenu", function (e) {
    if (e.target.closest(".item")) {
        e.preventDefault();
        e.target.closest(".item").remove();
    }
});