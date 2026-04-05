// 1. Identify the form
const productForm = document.querySelector("form");
const productList = document.getElementById("productList");

// Product constructor
function Product(name, price, category) {
    this.name = name;
    this.price = price;
    this.category = category;
}

// 2. Pull the information
function onSubmitProduct(event) {
    event.preventDefault();

    const name = productForm.elements["productName"].value.trim();
    const price = productForm.elements["productPrice"].value.trim();
    const category = productForm.elements["productCategory"].value;

    if (!name || !price) {
        console.log("Missing fields");
        return;
    }

    const newProduct = new Product(name, price, category);

    // Create card
    const card = createProductCard(newProduct);

    // Add to list
    productList.appendChild(card);

    // Reset form
    productForm.reset();
}

// 3. Create a product card with delete button
function createProductCard(product) {
    const card = document.createElement("div");
    card.className =
        "product-card d-flex align-items-center justify-content-between p-3 mb-2 rounded";

    // Badge color logic
    const badgeClass =
        product.category === "electronics" ? "bg-primary" : "bg-success";

    card.innerHTML = `
        <div>
            <h5 class="mb-1">
                <i class="bi bi-box-seam me-2"></i> ${product.name}
            </h5>
            <span class="badge ${badgeClass} text-white text-capitalize">
                ${product.category}
            </span>
        </div>

        <div class="d-flex align-items-center gap-3">
            <div class="price-tag fw-bold">
                <i class="bi bi-cash-coin me-1"></i> $${product.price}
            </div>

            <!-- Delete Button -->
            <button class="btn btn-outline-danger btn-sm delete-btn">
                <i class="bi bi-trash"></i>
            </button>
        </div>
    `;

    // Add delete functionality
    const deleteBtn = card.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
        card.remove();
    });

    return card;
}