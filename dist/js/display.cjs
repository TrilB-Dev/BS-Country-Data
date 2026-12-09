((root, factory) => {
  const api = factory(root && root.BsCountryData ? root.BsCountryData : null);

  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else if (root) {
    root.BsCountryDataDisplay = api;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this), (mainApi) => {
  let dataApi = mainApi;

  if (!dataApi && typeof module === 'object' && module.exports) {
    dataApi = require('../../index.js');
  }

  const displayElement = (element) => {
    if (dataApi && typeof dataApi.displayElement === 'function') {
      return dataApi.displayElement(element);
    }

    return element;
  };

  const displayElements = (rootElement = (typeof document !== 'undefined' ? document : null)) => {
    if (dataApi && typeof dataApi.displayElements === 'function') {
      return dataApi.displayElements(rootElement);
    }

    return [];
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => displayElements(document), { once: true });
    } else {
      displayElements(document);
    }
  }

  return {
    displayElement,
    displayElements,
  };
});
