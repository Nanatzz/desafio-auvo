const BasePage = require('./BasePage');

class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('.title');
    this.inventoryList = page.locator('.inventory_list');
    this.sortSelect = page.locator('.product_sort_container');
  }

  async selectProduct(productName) {
    await this.page.locator(`text=${productName}`).click();
  }

  async sortBy(optionValue) {
    await this.sortSelect.selectOption(optionValue);
  }

  async getFirstProductName() {
    return this.page.locator('.inventory_item_name').first().textContent();
  }
}

module.exports = ProductsPage;
