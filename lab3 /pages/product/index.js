import { ProductComponent } from "../../components/product/index.js";
import { BackButtonComponent } from "../../components/back-button/index.js";
import { MainPage } from "../main/index.js";
import { createRoverPreview } from "../../components/three-viewer/index.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent;
        this.id = id;
    }

    get pageRoot() {
        return document.getElementById("product-page");
    }

    getData() {
        const items = {
            1: {
                id: 1,
                src: "https://yandex-images.clstorage.net/la5i2R196/58123aY0Vss/eu2SMrSG45yU58fuL8ag10DM_98xn4HhW73ZNr1pqGDbFsFsktsnkJnFxaOizZ7o0pVBhH2Qah475d4z2FbP_a8-h6MlRiKe0HWA6r8Co5QQD_pLoh6SNdk9zCKksiE8R80coFmH7RoKERM2dt-MOkOPzsI_ir2Ku-eT-ckHmmOz6N72ul3i39N5B6xtzOjZ0IN3WebRWuFbZl225rAruEWHVGLbDGXShhmUvDna0bIPwMRe_Y_1y3ioVP3FhJ1i8yRX9PYbY18Rd43qoAItHNPMfRlik52mXmbTPqi9ITHEDhtolU2inU1Q0fH31JZ_Qo1KnzrDcok9pBD0BsofZ_srnPf2HytcUTIL5qlCKBjeCnvYLl8Uq5fi2vSm-aj0hwedotLLbNkMF1R89p2b_IYDA9Y9Sv3Ldy-ceE_DFm34LNmzc94k0dixgehuhmWSEMJ-Vqsb06HXoFJ7aX9suA5Blu8bh6_cwV_RNbvREf0OA0SZfcL1iLNvmDbJC1ak9mXZN_ZfKJQStQBgYgXsXR_N_Vmrl9stmmkUcu45q3xFyFEnWIQhF4hUUn0zklq3Q0tFUrgFekD7Zl-6T84V7HTmk7C2GGHTmjfM5-VCatsVTvPUbt8TJxpiFDRt9itxBoOR4F_C6dMIUBj6ORqV98vGQ9O_Q3MCc2dZtQ-CVi1x6NNz-5lqEBQ3yOrnCe8fHgL6WCwU0GpZqJk7obznPQ4D3SXXhaoVidtddDddlL1FxgnQ8s25g3FkmDEBwBJpui1Q_3CWpJXc8MSs5Y_nnB1E9xJpUNspnikbMiJ1pXaBQFxo1sauEkgb3Da2ld80iMYHmzGMeYAzJhS2QACT6vJkGz_4li2X27WKruHOZ9yeRfMaqhGeaJfvlXPrPir5zMoRKNoEY9tJ31y9_9XdNk9ESd--zXdIv6Rb-gOMmW064ZA79N0jXF29iS0pRqxd08t1XiGfVS4RKB79rU",
                title: "Направленная антенна",
                text: "Система высокоскоростной связи с Землей для передачи научных данных.",
                distance: "225 млн км",
                speed: "8.4 Мбит/с",
                session: "18 мин",
                details: "Направленная антенна обеспечивает максимальную скорость передачи, но требует точного наведения на Землю и стабильной ориентации платформы марсохода."
            },
            2: {
                id: 2,
                src: "https://images-assets.nasa.gov/image/PIA24420/PIA24420~medium.jpg",
                title: "Всенаправленная антенна",
                text: "Надёжная связь с меньшей пропускной способностью.",
                distance: "225 млн км",
                speed: "256 Кбит/с",
                session: "45 мин",
                details: "Используется для базовой служебной связи, передачи команд и резервного канала обмена данными."
            },
            3: {
                id: 3,
                src: "https://images-assets.nasa.gov/image/PIA04916/PIA04916~medium.jpg",
                title: "Орбитальный ретранслятор",
                text: "Схема связи через спутник на орбите Марса.",
                distance: "225 млн км",
                speed: "32 Мбит/с",
                session: "12 мин",
                details: "Ретрансляция через орбитальный аппарат позволяет увеличить объём передаваемых данных и сократить длительность сеанса связи."
            },
            4: {
                id: 4,
                is3D: true,
                title: "NASA Perseverance Rover",
                text: "Интерактивная 3D-модель марсохода NASA.",
                distance: "Марс",
                speed: "3D GLB",
                session: "Realtime",
                details: "Модель марсохода Perseverance, загружаемая через Three.js и GLTFLoader."
            }
        };

        return items[this.id];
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

        const data = this.getData();

        if (data.is3D) {
            const wrapper = document.createElement("div");
            wrapper.className = "rover-page";

            wrapper.innerHTML = `
                <div class="rover-info">
                    <div>
                        <p class="detail-label">NASA 3D Mission</p>
                        <h2 class="page-title mb-3">${data.title}</h2>
                        <p class="page-subtitle mb-4">${data.details}</p>
                    </div>

                    <div class="rover-stats">
                        <div>
                            <span>Object</span>
                            <strong>Perseverance</strong>
                        </div>
                        <div>
                            <span>Format</span>
                            <strong>GLB</strong>
                        </div>
                        <div>
                            <span>Engine</span>
                            <strong>Three.js</strong>
                        </div>
                    </div>
                </div>

                <div id="rover-viewer" class="rover-viewer"></div>
            `;

            this.pageRoot.appendChild(wrapper);

            const roverContainer = document.getElementById("rover-viewer");
            createRoverPreview(roverContainer);
        } else {
            const product = new ProductComponent(this.pageRoot);
            product.render(data);
        }
    }
}
