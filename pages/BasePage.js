class BasePage {
  constructor(page) {
    this.page = page;
  }

  async waitForURL(urlPart) {
    await this.page.waitForURL(new RegExp(urlPart));
  }

  async getText(locator) {
    return await locator.textContent();
  }
}

module.exports = BasePage;
