export class ProductCardComponent {
  constructor(parent) {
      this.parent = parent;
  }

  addListeners(data, listener) {
      document
          .getElementById(`card-button-${data.id}`)
          .addEventListener("click", listener);
  }

  getHTML(data) {
      return `
          <div class="card nasa-card" style="width: 22rem;">
              <img src="${data.src}" class="card-img-top" alt="${data.title}" style="height: 220px; object-fit: cover;">
              <div class="card-body">
                  <h5 class="card-title">${data.title}</h5>
                  <p class="card-text">${data.text}</p>
                  <button
                      id="card-button-${data.id}"
                      data-id="${data.id}"
                      class="btn btn-primary nasa-btn"
                      type="button">
                      Открыть
                  </button>
              </div>
          </div>
      `;
  }

  render(data, listener) {
      const html = this.getHTML(data);
      this.parent.insertAdjacentHTML("beforeend", html);
      this.addListeners(data, listener);
  }
}
