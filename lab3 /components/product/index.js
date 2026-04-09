export class ProductComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(data) {
        return `
            <div class="card nasa-card mb-3 p-2">
                <div class="row g-0">
                    <div class="col-md-5">
                        <img src="${data.src}" class="img-fluid rounded-start h-100" alt="${data.title}" style="object-fit: cover;">
                    </div>
                    <div class="col-md-7">
                        <div class="card-body">
                            <h2 class="card-title mb-3">${data.title}</h2>
                            <p class="card-text">${data.text}</p>
                            <p class="card-text">${data.details}</p>

                            <div class="row mt-4">
                                <div class="col-sm-4 mb-3">
                                    <div class="detail-label">Расстояние</div>
                                    <div class="detail-value">${data.distance}</div>
                                </div>
                                <div class="col-sm-4 mb-3">
                                    <div class="detail-label">Скорость</div>
                                    <div class="detail-value">${data.speed}</div>
                                </div>
                                <div class="col-sm-4 mb-3">
                                    <div class="detail-label">Сеанс связи</div>
                                    <div class="detail-value">${data.session}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    render(data) {
        const html = this.getHTML(data);
        this.parent.insertAdjacentHTML("beforeend", html);
    }
}
