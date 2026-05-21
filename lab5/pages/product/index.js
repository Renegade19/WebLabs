import { ProductComponent } from "../../components/product/index.js";
import { BackButtonComponent } from "../../components/back-button/index.js";
import { MainPage } from "../main/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    get pageRoot() {
        return document.getElementById("product-page");
    }

    getData() {
        ajax.get(stockUrls.getStockById(this.id), (data, status) => {
            if (status === 200 && data) {
                this.renderData(data);
            } else {
                this.pageRoot.innerHTML = `<p class="text-danger">Карточка не найдена (${status})</p>`;
            }
        });
    }

    renderData(item) {
        const product = new ProductComponent(this.pageRoot);
        product.render(item);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn btn-danger mt-3 ms-3";
        deleteBtn.textContent = "Удалить карточку";
        deleteBtn.addEventListener("click", () => this.deleteStock(item.id));
        this.pageRoot.appendChild(deleteBtn);
    }

    deleteStock(id) {
        if (!confirm("Вы уверены, что хотите удалить эту карточку?")) return;

        ajax.delete(stockUrls.removeStockById(id), (data, status) => {
            if (status === 204 || status === 200) {
                alert("Карточка успешно удалена");
                const mainPage = new MainPage(this.parent);
                mainPage.render();
            } else {
                alert(`Ошибка при удалении (статус: ${status})`);
            }
        });
    }

    getHTML() {
        return `
            <div class="container py-5">
                <div id="product-page"></div>
            </div>
        `;
    }

    clickBack() {
        const mainPage = new MainPage(this.parent);
        mainPage.render();
    }

    render() {
        this.parent.innerHTML = "";
        const html = this.getHTML();
        this.parent.insertAdjacentHTML("beforeend", html);

        const backButton = new BackButtonComponent(this.pageRoot);
        backButton.render(this.clickBack.bind(this));

        this.getData();
    }
}
