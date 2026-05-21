import { ProductCardComponent } from "../../components/product-card/index.js";
import { ProductPage } from "../product/index.js";
import { ajax } from "../../modules/ajax.js";
import { stockUrls } from "../../modules/stockUrls.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
    }

    get pageRoot() {
        return document.getElementById("main-page");
    }

    get searchInput() {
        return document.getElementById("search-input");
    }

    getData(title = "") {
        const url = title ? stockUrls.getStocksByTitle(title) : stockUrls.getStocks();
        ajax.get(url, (data, status) => {
            if (status === 200 && data) {
                this.renderData(data);
            } else {
                this.pageRoot.innerHTML = `<p class="text-danger">Ошибка загрузки данных (${status})</p>`;
            }
        });
    }

    renderData(items) {
        this.pageRoot.innerHTML = "";
        if (items.length === 0) {
            this.pageRoot.innerHTML = `<p class="text-muted w-100 text-center">Ничего не найдено</p>`;
            return;
        }
        items.forEach((item) => {
            const productCard = new ProductCardComponent(this.pageRoot);
            productCard.render(item, this.clickCard.bind(this));
        });
    }

    getHTML() {
        return `
            <div class="container py-5">
                <div class="hero-box p-4 p-md-5 mb-4">
                    <h1 class="page-title mb-3">Mars Rover Communications</h1>
                    <p class="page-subtitle mb-0">
                        Лабораторная работа №5. Расчёт параметров связи с марсоходом:
                        типы антенн, орбитальные ретрансляторы, скорость передачи данных и время сеанса связи.
                    </p>
                </div>

                <div class="mb-4 d-flex gap-2 justify-content-center">
                    <input
                        id="search-input"
                        type="text"
                        class="form-control nasa-input"
                        placeholder="Поиск по названию..."
                        style="max-width: 400px;"
                    />
                    <button id="search-btn" class="btn btn-primary nasa-btn" type="button">Найти</button>
                    <button id="reset-btn" class="btn btn-outline-secondary" type="button">Сбросить</button>
                </div>

                <div id="main-page" class="d-flex flex-wrap gap-4 justify-content-center"></div>
            </div>
        `;
    }

    clickCard(e) {
        const cardId = e.target.dataset.id;
        const productPage = new ProductPage(this.parent, cardId);
        productPage.render();
    }

    addListeners() {
        document.getElementById("search-btn").addEventListener("click", () => {
            this.getData(this.searchInput.value.trim());
        });

        document.getElementById("reset-btn").addEventListener("click", () => {
            this.searchInput.value = "";
            this.getData();
        });

        this.searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                this.getData(this.searchInput.value.trim());
            }
        });
    }

    render() {
        this.parent.innerHTML = "";
        const html = this.getHTML();
        this.parent.insertAdjacentHTML("beforeend", html);
        this.addListeners();
        this.getData();
    }
}
