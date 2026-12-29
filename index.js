/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/menu.png"
/*!**********************!*\
  !*** ./src/menu.png ***!
  \**********************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"914fe93eac2da394f3cb.png\";\n\n//# sourceURL=webpack://crispy-pancake/./src/menu.png?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _nav_home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./nav/home.js */ \"./src/nav/home.js\");\n/* harmony import */ var _nav_menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./nav/menu.js */ \"./src/nav/menu.js\");\n/* harmony import */ var _nav_about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./nav/about.js */ \"./src/nav/about.js\");\n\r\n\r\n\r\n\r\n\r\nconst homeBtn = document.getElementById(\"home-btn\");\r\nconst menuBtn = document.getElementById(\"menu-btn\");\r\nconst aboutBtn = document.getElementById(\"about-btn\")\r\n\r\nhomeBtn.addEventListener(\"click\", _nav_home_js__WEBPACK_IMPORTED_MODULE_0__.homeContent);\r\nmenuBtn.addEventListener(\"click\", _nav_menu_js__WEBPACK_IMPORTED_MODULE_1__.menuContent);\r\naboutBtn.addEventListener(\"click\", _nav_about_js__WEBPACK_IMPORTED_MODULE_2__.aboutContent);\n\n//# sourceURL=webpack://crispy-pancake/./src/index.js?\n}");

/***/ },

/***/ "./src/nav/about.js"
/*!**************************!*\
  !*** ./src/nav/about.js ***!
  \**************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   aboutContent: () => (/* binding */ aboutContent)\n/* harmony export */ });\nfunction aboutContent() {\r\n    const content = document.getElementById(\"content\");\r\n    content.textContent = \"\"\r\n\r\n    const header = document.createElement(\"h3\");\r\n    header.textContent = \"This is the About section\";\r\n\r\n    const p = document.createElement(\"p\");\r\n    p.textContent = \"The End\"\r\n\r\n    content.appendChild(header);\r\n    content.appendChild(p);\r\n}\n\n//# sourceURL=webpack://crispy-pancake/./src/nav/about.js?\n}");

/***/ },

/***/ "./src/nav/home.js"
/*!*************************!*\
  !*** ./src/nav/home.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   homeContent: () => (/* binding */ homeContent)\n/* harmony export */ });\nfunction homeContent() {\r\n    const content = document.getElementById(\"content\");\r\n    content.textContent = \"\";\r\n\r\n    const header = document.createElement(\"h3\");\r\n\r\n    header.textContent = \"This is the Home Section\";\r\n\r\n    const p = document.createElement(\"p\");\r\n\r\n    p.textContent = \"Lorem ipsum dolor sit amet consectetur adipisicing elit. Sint quia nesciunt minus, tempore reprehenderit eum accusamus vel adipisci voluptas, non modi autem ad nemo labore? Dolore nesciunt pariatur molestiae minima\"\r\n\r\n    content.appendChild(header);\r\n    content.appendChild(p);\r\n}\n\n//# sourceURL=webpack://crispy-pancake/./src/nav/home.js?\n}");

/***/ },

/***/ "./src/nav/menu.js"
/*!*************************!*\
  !*** ./src/nav/menu.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   menuContent: () => (/* binding */ menuContent)\n/* harmony export */ });\n/* harmony import */ var _menu_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../menu.png */ \"./src/menu.png\");\n\r\n\r\nfunction menuContent() {\r\n    const content = document.getElementById(\"content\");\r\n    content.textContent = \"\";\r\n    const header = document.createElement(\"h3\");\r\n\r\n    header.textContent = \"This is the menu section\"\r\n\r\n\r\n    const image = document.createElement(\"img\");\r\n    image.src = _menu_png__WEBPACK_IMPORTED_MODULE_0__;\r\n\r\n    const p = document.createElement(\"p\");\r\n    p.textContent = \"Lorem\"\r\n\r\n    content.appendChild(header);\r\n    content.appendChild(image);\r\n    content.appendChild(p);\r\n\r\n}\n\n//# sourceURL=webpack://crispy-pancake/./src/nav/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (typeof document !== "undefined") {
/******/ 			var currentScript = document.currentScript;
/******/ 			scriptUrl = currentScript && /^script$/i.test(currentScript.tagName) && currentScript.src || document.baseURI;
/******/ 		} else if (typeof importScripts !== "undefined") scriptUrl = location + "";
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;