import { ProductCardComponent } from "../../components/product-card/index.js";
import { ProductPage } from "../product/index.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
    }

    get pageRoot() {
        return document.getElementById("main-page");
    }

    getData() {
        return [
            {
                id: 1,
                src: "https://yandex-images.clstorage.net/la5i2R196/58123aY0Vss/eu2SMrSG45yU58fuL8ag10DM_98xn4HhW73ZNr1pqGDbFsFsktsnkJnFxaOizZ7o0pVBhH2Qah475d4z2FbP_a8-h6MlRiKe0HWA6r8Co5QQD_pLoh6SNdk9zCKksiE8R80coFmH7RoKERM2dt-MOkOPzsI_ir2Ku-eT-ckHmmOz6N72ul3i39N5B6xtzOjZ0IN3WebRWuFbZl225rAruEWHVGLbDGXShhmUvDna0bIPwMRe_Y_1y3ioVP3FhJ1i8yRX9PYbY18Rd43qoAItHNPMfRlik52mXmbTPqi9ITHEDhtolU2inU1Q0fH31JZ_Qo1KnzrDcok9pBD0BsofZ_srnPf2HytcUTIL5qlCKBjeCnvYLl8Uq5fi2vSm-aj0hwedotLLbNkMF1R89p2b_IYDA9Y9Sv3Ldy-ceE_DFm34LNmzc94k0dixgehuhmWSEMJ-Vqsb06HXoFJ7aX9suA5Blu8bh6_cwV_RNbvREf0OA0SZfcL1iLNvmDbJC1ak9mXZN_ZfKJQStQBgYgXsXR_N_Vmrl9stmmkUcu45q3xFyFEnWIQhF4hUUn0zklq3Q0tFUrgFekD7Zl-6T84V7HTmk7C2GGHTmjfM5-VCatsVTvPUbt8TJxpiFDRt9itxBoOR4F_C6dMIUBj6ORqV98vGQ9O_Q3MCc2dZtQ-CVi1x6NNz-5lqEBQ3yOrnCe8fHgL6WCwU0GpZqJk7obznPQ4D3SXXhaoVidtddDddlL1FxgnQ8s25g3FkmDEBwBJpui1Q_3CWpJXc8MSs5Y_nnB1E9xJpUNspnikbMiJ1pXaBQFxo1sauEkgb3Da2ld80iMYHmzGMeYAzJhS2QACT6vJkGz_4li2X27WKruHOZ9yeRfMaqhGeaJfvlXPrPir5zMoRKNoEY9tJ31y9_9XdNk9ESd--zXdIv6Rb-gOMmW064ZA79N0jXF29iS0pRqxd08t1XiGfVS4RKB79rU",
                title: "Направленная антенна",
                text: "Высокоскоростной канал связи с Землей при точном наведении.",
                distance: "225 млн км",
                speed: "8.4 Мбит/с",
                session: "18 мин",
                details: "Используется для передачи больших объёмов телеметрии и научных данных. Требует точного позиционирования антенны на Землю."
            },
            {
                id: 2,
                src: "https://images-assets.nasa.gov/image/PIA24420/PIA24420~medium.jpg",
                title: "Всенаправленная антенна",
                text: "Устойчивый канал связи при низкой скорости передачи данных.",
                distance: "225 млн км",
                speed: "256 Кбит/с",
                session: "45 мин",
                details: "Подходит для служебной связи и передачи базовых команд. Преимущество — надёжность при меньших требованиях к ориентации."
            },
            {
                id: 3,
                src: "https://images-assets.nasa.gov/image/PIA04916/PIA04916~medium.jpg",
                title: "Орбитальный ретранслятор",
                text: "Передача данных через орбитальный аппарат вокруг Марса.",
                distance: "225 млн км",
                speed: "32 Мбит/с",
                session: "12 мин",
                details: "Марсоход передаёт данные на орбитальный аппарат, который ретранслирует их на Землю. Это наиболее эффективный режим для научных миссий."
            },
            {
                id: 4,
                src:"https://www.nasa.gov/wp-content/uploads/2020/07/pia23764.jpg",
                title: "NASA Perseverance Rover",
                text: "Интерактивная 3D-модель марсохода NASA.",
                distance: "Марс",
                speed: "3D GLB",
                session: "Realtime",
                details: "Модель марсохода Perseverance, загружаемая через Three.js и GLTFLoader."
            }
        ];
    }

    getHTML() {
        return `
            <div class="container py-5">
                <div class="hero-box p-4 p-md-5 mb-4">
                    <h1 class="page-title mb-3">Mars Rover Communications</h1>
                    <p class="page-subtitle mb-0">
                        Лабораторная работа №3. Расчёт параметров связи с марсоходом:
                        типы антенн, орбитальные ретрансляторы, скорость передачи данных и время сеанса связи.
                    </p>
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

    render() {
        this.parent.innerHTML = "";
        const html = this.getHTML();
        this.parent.insertAdjacentHTML("beforeend", html);

        const data = this.getData();

        data.forEach((item) => {
            const productCard = new ProductCardComponent(this.pageRoot);
            productCard.render(item, this.clickCard.bind(this));
        });
    }
}
