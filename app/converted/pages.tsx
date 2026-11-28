import { createElement as h } from "react";
import { cssStyle } from "./runtime";

function Page_dashboard() {
  return h("div", {className: "text-gray-800"},
    "\n",
    "\n",
    "\n",
    "\n",
    "\n\n",
    h("div", {"className": "dashboard-container flex flex-col flex-grow"},
      "\n\n  ",
      h("nav", {"className": "bg-white/80 backdrop-blur-md py-4 shadow-md sticky top-0 z-10 rounded-b-xl w-full"},
        "\n    ",
        h("div", {"className": "container mx-auto px-4 flex justify-between items-center"},
          "\n        ",
          h("div", {"className": "flex items-center space-x-6"},
            "\n            ",
            h("a", {"href": "/", "className": "text-xl font-semibold text-blue-600"},
              "QGin"
            ),
            "\n\n            ",
            "\n            ",
            h("nav", {"className": "hidden md:block"},
              "\n                ",
              h("ul", {"className": "flex space-x-6 items-center"},
                "\n                    ",
                h("li", null,
                  h("a", {"href": "/#features", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                    "Features"
                  )
                ),
                "\n                    ",
                h("li", null,
                  h("a", {"href": "/#contact", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                    "Contact"
                  )
                ),
                "\n                    ",
                h("li", null,
                  h("a", {"href": "/pricing", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                    "Pricing"
                  )
                ),
                "\n                    ",
                "\n                    ",
                h("li", null,
                  h("a", {"href": "/dashboard", "className": "text-blue-600 font-semibold", "aria-current": "page"},
                    "Dashboard"
                  )
                ),
                "\n                "
              ),
              "\n            "
            ),
            "\n        "
          ),
          "\n\n        ",
          h("div", {"className": "flex items-center space-x-6"},
            "\n            ",
            "\n            ",
            h("a", {"href": "/login", "id": "nav-action-button", "className": "bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"},
              "\n                Login\n            "
            ),
            "\n\n            ",
            "\n            ",
            h("div", {"className": "relative hidden", "id": "userMenuContainer"},
              "\n              ",
              h("button", {"id": "userMenuButton", "type": "button", "className": "p-1.5 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"},
                "\n                ",
                h("svg", {"xmlns": "http://www.w3.org/2000/svg", "width": "24", "height": "24", "fill": "currentColor", "className": "bi bi-person-circle text-gray-600 hover:text-blue-600", "viewBox": "0 0 16 16"},
                  "\n                  ",
                  h("path", {"d": "M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"}),
                  "\n                  ",
                  h("path", {"fillRule": "evenodd", "d": "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"}),
                  "\n                "
                ),
                "\n              "
              ),
              "\n\n              ",
              h("div", {"id": "userDropdown", "className": "origin-top-right absolute right-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none hidden z-20"},
                "\n                  ",
                "\n                  ",
                h("div", {"className": "px-4 py-3"},
                  "\n                      ",
                  h("p", {"className": "text-sm font-semibold text-gray-900"},
                    "Logged in as"
                  ),
                  "\n                      ",
                  h("p", {"id": "profile-name", "className": "text-lg font-bold text-blue-600 truncate"},
                    "Loading..."
                  ),
                  "\n                      ",
                  h("p", {"id": "profile-email", "className": "text-sm text-gray-500 truncate"},
                    "..."
                  ),
                  "\n\n                      ",
                  "\n                      ",
                  h("div", {"className": "mt-3 space-y-1 text-sm"},
                    "\n                          ",
                    h("div", {"className": "flex justify-between"},
                      "\n                              ",
                      h("span", {"className": "text-gray-600 font-medium"},
                        "Contact:"
                      ),
                      "\n                              ",
                      h("span", {"id": "profile-contact", "className": "text-gray-800"},
                        "..."
                      ),
                      "\n                          "
                    ),
                    "\n                          ",
                    h("div", {"className": "flex justify-between"},
                      "\n                              ",
                      h("span", {"className": "text-gray-600 font-medium"},
                        "DOB:"
                      ),
                      "\n                              ",
                      h("span", {"id": "profile-dob", "className": "text-gray-800"},
                        "..."
                      ),
                      "\n                          "
                    ),
                    "\n                          ",
                    h("div", {"className": "flex justify-between"},
                      "\n                              ",
                      h("span", {"className": "text-gray-600 font-medium"},
                        "Credits:"
                      ),
                      "\n                              ",
                      h("span", {"id": "profile-credits", "className": "font-bold text-green-600"},
                        "..."
                      ),
                      "\n                          "
                    ),
                    "\n                      "
                  ),
                  "\n                  "
                ),
                "\n\n                  ",
                "\n                  ",
                h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                  "\n                      ",
                  h("a", {"href": "/dashboard", "className": "block px-4 py-2 text-sm text-blue-600 font-semibold", "aria-current": "page", "role": "menuitem"},
                    "Dashboard"
                  ),
                  "\n                      ",
                  h("a", {"href": "/update-profile", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                    "Update Profile"
                  ),
                  "\n                  "
                ),
                "\n\n                  ",
                "\n                  ",
                h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                  "\n                      ",
                  h("a", {"href": "#", "id": "logoutButton", "className": "block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 hover:text-red-800 font-medium transition-colors", "role": "menuitem"},
                    "Logout"
                  ),
                  "\n                  "
                ),
                "\n              "
              ),
              "\n            "
            ),
            "\n\n            ",
            "\n            ",
            h("button", {"id": "hamburger-btn", "className": "md:hidden text-gray-700 focus:outline-none", "aria-label": "Toggle Navigation"},
              "\n                ",
              h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
                "\n                    ",
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}),
                "\n                "
              ),
              "\n            "
            ),
            "\n        "
          ),
          "\n    "
        ),
        "\n  "
      ),
      "\n\n  ",
      h("div", {"id": "mobile-menu", "className": "hidden fixed top-0 left-0 w-full h-full bg-gray-900/90 z-50"},
        "\n      ",
        h("div", {"className": "bg-white rounded-lg shadow-xl m-8 p-6"},
          "\n          ",
          h("div", {"className": "flex justify-end mb-4"},
            "\n              ",
            h("button", {"id": "close-menu-btn", "className": "text-gray-700 focus:outline-none", "aria-label": "Close Menu"},
              "\n                  ",
              h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
                "\n                      ",
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 18L18 6M6 6l12 12"}),
                "\n                  "
              ),
              "\n              "
            ),
            "\n          "
          ),
          "\n          ",
          h("nav", {"className": "block"},
            "\n              ",
            h("ul", {"className": "space-y-4"},
              "\n                  ",
              h("li", null,
                h("a", {"href": "/#features", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Features"
                )
              ),
              "\n                  ",
              h("li", null,
                h("a", {"href": "/#contact", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Contact"
                )
              ),
              "\n                  ",
              h("li", null,
                h("a", {"href": "/pricing", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Pricing"
                )
              ),
              "\n                   ",
              "\n                  ",
              h("li", null,
                h("a", {"href": "/dashboard", "className": "block text-lg text-blue-600 font-semibold", "aria-current": "page"},
                  "Dashboard"
                )
              ),
              "\n              "
            ),
            "\n          "
          ),
          "\n      "
        ),
        "\n  "
      ),
      "\n\n  ",
      h("header", {"className": "bg-white/80 backdrop-blur-md py-4 shadow-md rounded-xl mx-4 mt-4 flex flex-col md:flex-row justify-between items-center px-6 mb-4"},
        "\n    ",
        h("div", {"className": "flex items-center gap-4 mb-4 md:mb-0"},
          "\n      ",
          h("h1", {"className": "text-2xl font-semibold text-gray-800"},
            "Question Papers"
          ),
          "\n      ",
          h("a", {"href": "/prompt", "className": "create-new-button bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg flex items-center gap-2 transition-colors"},
            "\n        ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "width": "16", "height": "16", "fill": "currentColor", "className": "bi bi-plus-lg", "viewBox": "0 0 16 16"},
              "\n          ",
              h("path", {"fillRule": "evenodd", "d": "M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"}),
              "\n        "
            ),
            "\n        Create New Project\n      "
          ),
          "\n    "
        ),
        "\n    ",
        h("div", {"className": "controls flex items-center gap-4 w-full md:w-auto"},
          "\n      ",
          h("input", {"type": "text", "id": "searchInput", "placeholder": "Search projects...", "className": "px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-100 w-full md:w-64"}),
          "\n      ",
          h("div", {"className": "flex items-center gap-2"},
            "\n        ",
            h("label", {"htmlFor": "sortBy", "className": "text-sm font-medium text-gray-600 sr-only md:not-sr-only"},
              "Sort by:"
            ),
            "\n        ",
            h("select", {"id": "sortBy", "className": "px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"},
              "\n          ",
              h("option", {"value": "last_edited"},
                "Last Edited"
              ),
              "\n          ",
              h("option", {"value": "name"},
                "Name"
              ),
              "\n          ",
              h("option", {"value": "created_at"},
                "Date Created"
              ),
              "\n        "
            ),
            "\n        ",
            h("button", {"id": "sortDirBtn", "className": "p-2 rounded-lg hover:bg-gray-200 transition-colors", "title": "Toggle Sort Direction"},
              "\n          ",
              h("svg", {"id": "sort-desc-icon", "xmlns": "http://www.w3.org/2000/svg", "width": "20", "height": "20", "fill": "currentColor", "className": "bi bi-sort-down text-gray-600", "viewBox": "0 0 16 16"},
                "\n            ",
                h("path", {"d": "M3.5 2.5a.5.5 0 0 0-1 0v8.793l-1.146-1.147a.5.5 0 0 0-.708.708l2 1.999.007.007a.497.497 0 0 0 .7-.006l2-2a.5.5 0 0 0-.707-.708L3.5 11.293V2.5zm3.5 1a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zM7.5 6a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1h-5zm0 3a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1h-3zm0 3a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1h-1z"}),
                "\n          "
              ),
              "\n          ",
              h("svg", {"id": "sort-asc-icon", "xmlns": "http://www.w3.org/2000/svg", "width": "20", "height": "20", "fill": "currentColor", "className": "bi bi-sort-up hidden text-gray-600", "viewBox": "0 0 16 16"},
                "\n            ",
                h("path", {"d": "M3.5 13.5a.5.5 0 0 1-1 0V4.707L1.354 5.854a.5.5 0 1 1-.708-.708l2-1.999.007-.007a.498.498 0 0 1 .7.006l2 2a.5.5 0 1 1-.707.708L3.5 4.707V13.5zm3.5-9a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5zM7.5 8a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1h-5zm0 3a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1h-3zm0 3a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1h-1z"}),
                "\n          "
              ),
              "\n        "
            ),
            "\n      "
          ),
          "\n    "
        ),
        "\n  "
      ),
      "\n\n  ",
      h("main", {"id": "qp-list-container", "className": "bg-white shadow-md rounded-lg mx-4 overflow-hidden flex-grow"},
        "\n    ",
        h("div", {"className": "loading-placeholder text-center text-gray-500 text-lg py-10"},
          "Loading question papers..."
        ),
        "\n  "
      ),
      "\n\n  ",
      h("footer", {"className": "text-center text-gray-500 text-sm py-4 border-t border-gray-200 mt-8"},
        "\n    ",
        h("p", null,
          "© 2025 Academic Department"
        ),
        "\n  "
      ),
      "\n"
    ),
    "\n\n",
    "\n\n",
    "\n",
    "\n\n\n"
  );
}

function Page_error() {
  return h("div", {},
    "\n",
    "\n",
    "\n",
    "\n",
    h("header", {"className": "fixed-header bg-gradient-to-r from-blue-200 to-purple-300 py-4 px-6 flex justify-start items-center"},
      "\n  ",
      h("h1", {"className": "text-xl font-semibold"},
        "\n    ",
        h("a", {"href": "/", "className": "text-blue-600 hover:text-blue-700"},
          "QGin"
        ),
        "\n  "
      ),
      "\n"
    ),
    "\n\n",
    h("div", {"className": "auth-background pt-16"},
      "\n  ",
      h("div", {"className": "card-container"},
        "\n    ",
        h("img", {"src": "images/cat.png", "alt": "Sad Pookie Cat", "className": "pookie-img"}),
        "\n    ",
        h("h2", {"className": "text-2xl font-bold text-red-500 mb-3"},
          "Uh-oh! Something went wrong..."
        ),
        "\n    ",
        h("p", {"className": "text-gray-700 text-md mb-6"},
          "\n      The Developer might have run out of coffee… ",
          h("br", null),
          " Let me refill it real quick ☕\n    "
        ),
        "\n    ",
        h("a", {"href": "/", "className": "inline-block bg-blue-500 text-white font-semibold px-5 py-2 rounded-md transition duration-300 hover:bg-blue-600"},
          "\n      Try Again\n    "
        ),
        "\n  "
      ),
      "\n"
    ),
    "\n",
    "\n",
    "\n"
  );
}

function Page_index() {
  return h("div", {className: "text-gray-800"},
    "\n",
    "\n",
    "\n",
    " ",
    "\n\n",
    h("header", {"className": "bg-white/80 backdrop-blur-md py-4 shadow-md sticky top-0 z-10 rounded-b-xl"},
      "\n    ",
      h("div", {"className": "container mx-auto px-4 flex justify-between items-center"},
        "\n        ",
        "\n        ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n            ",
          h("a", {"href": "/", "className": "text-xl font-semibold text-blue-600"},
            "QGin"
          ),
          "\n            ",
          h("nav", {"className": "hidden md:block"},
            "\n                ",
            h("ul", {"className": "flex space-x-6 items-center"},
              "\n                    ",
              h("li", null,
                h("a", {"href": "#features", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Features"
                )
              ),
              "\n                    ",
              "\n                    ",
              h("li", null,
                h("a", {"href": "#contact", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Contact"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/pricing", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Pricing"
                )
              ),
              "\n                    ",
              h("li", {"id": "dashboard-link-container", "className": "hidden"},
                h("a", {"href": "/dashboard", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Dashboard"
                )
              ),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        ",
        "\n\n        ",
        "\n        ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n             ",
          "\n             ",
          h("div", {"id": "get-started-li", "className": "hidden"},
            " ",
            "\n                 ",
            h("a", {"href": "/login", "className": "login-link bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white px-6 py-2 rounded-full shadow-md hover:shadow-lg transition duration-300 hidden md:block"},
              "Get Started"
            ),
            " ",
            "\n            "
          ),
          "\n            \n            ",
          "\n            ",
          h("div", {"id": "userMenuContainer", "className": "relative hidden"},
            "\n                ",
            h("button", {"id": "userMenuButton", "type": "button", "className": "p-1.5 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"},
              "\n                    ",
              h("svg", {"xmlns": "http://www.w3.org/2000/svg", "width": "24", "height": "24", "fill": "currentColor", "className": "bi bi-person-circle text-gray-600 hover:text-blue-600", "viewBox": "0 0 16 16"},
                "\n                        ",
                h("path", {"d": "M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"}),
                "\n                        ",
                h("path", {"fillRule": "evenodd", "d": "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"}),
                "\n                    "
              ),
              "\n                "
            ),
            "\n                \n                ",
            h("div", {"id": "userDropdown", "className": "origin-top-right absolute right-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none hidden z-20"},
              "\n                    ",
              h("div", {"className": "px-4 py-3"},
                "\n                        ",
                h("p", {"className": "text-sm font-semibold text-gray-900"},
                  "Logged in as"
                ),
                "\n                        ",
                h("p", {"id": "profile-name", "className": "text-lg font-bold text-blue-600 truncate"},
                  "Loading..."
                ),
                "\n                        ",
                h("p", {"id": "profile-email", "className": "text-sm text-gray-500 truncate"},
                  "..."
                ),
                "\n                        ",
                h("div", {"className": "mt-3 space-y-1 text-sm"},
                  "\n                            ",
                  h("div", {"className": "flex justify-between"},
                    "\n                                ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Contact:"
                    ),
                    "\n                                ",
                    h("span", {"id": "profile-contact", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                            "
                  ),
                  "\n                            ",
                  h("div", {"className": "flex justify-between"},
                    "\n                                ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "DOB:"
                    ),
                    "\n                                ",
                    h("span", {"id": "profile-dob", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                            "
                  ),
                  "\n                            ",
                  h("div", {"className": "flex justify-between"},
                    "\n                                ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Credits:"
                    ),
                    "\n                                ",
                    h("span", {"id": "profile-credits", "className": "font-bold text-green-600"},
                      "..."
                    ),
                    "\n                            "
                  ),
                  "\n                        "
                ),
                "\n                    "
              ),
              "\n                    ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                        ",
                h("a", {"href": "/dashboard", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Dashboard"
                ),
                "\n                        ",
                h("a", {"href": "/update-profile", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Update Profile"
                ),
                "\n                    "
              ),
              "\n                    ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                        ",
                h("a", {"href": "#", "id": "logoutButton", "className": "block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 hover:text-red-800 font-medium transition-colors", "role": "menuitem"},
                  "Logout"
                ),
                "\n                    "
              ),
              "\n                "
            ),
            "\n            "
          ),
          "\n\n            ",
          "\n            ",
          h("button", {"id": "hamburger-btn", "className": "md:hidden text-gray-700 focus:outline-none", "aria-label": "Toggle Navigation"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        ",
        "\n    "
      ),
      "\n"
    ),
    "\n\n",
    h("div", {"id": "mobile-menu", "className": "hidden fixed top-0 left-0 w-full h-full bg-gray-900/90 z-50"},
      "\n    ",
      h("div", {"className": "bg-white rounded-lg shadow-xl m-8 p-6"},
        "\n        ",
        h("div", {"className": "flex justify-end mb-4"},
          "\n            ",
          h("button", {"id": "close-menu-btn", "className": "text-gray-700 focus:outline-none", "aria-label": "Close Menu"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 18L18 6M6 6l12 12"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        ",
        h("nav", {"className": "block"},
          "\n            ",
          h("ul", {"className": "space-y-4"},
            "\n                ",
            h("li", null,
              h("a", {"href": "#features", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Features"
              )
            ),
            "\n                ",
            "\n                ",
            h("li", null,
              h("a", {"href": "#contact", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Contact"
              )
            ),
            "\n                ",
            h("li", null,
              h("a", {"href": "/pricing", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Pricing"
              )
            ),
            "\n                ",
            "\n                 ",
            h("li", {"id": "mobile-dashboard-link-container", "className": "hidden"},
              h("a", {"href": "/dashboard", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Dashboard"
              )
            ),
            "\n                 ",
            "\n                ",
            h("li", null,
              h("a", {"id": "mobile-get-started", "href": "/login", "className": "login-link block bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white px-6 py-2 rounded-full shadow-md hover:shadow-lg transition duration-300 text-lg"},
                "Get Started"
              )
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n\n",
    h("main", {"className": "container mx-auto px-4 py-10"},
      "\n    ",
      h("section", {"className": "text-center md:text-left grid md:grid-cols-2 gap-8 items-center"},
        "\n        ",
        h("div", {"className": "animated-element"},
          "\n            ",
          h("h1", {"className": "text-4xl md:text-5xl font-bold text-gray-800 mb-4"},
            "Generate Question Papers Effortlessly with AI"
          ),
          "\n            ",
          h("p", {"className": "text-lg text-gray-600 mb-8"},
            "QGin is an AI-powered platform that helps you create high-quality, customized question papers in minutes. Save time and improve assessment quality."
          ),
          "\n            ",
          h("a", {"id": "try-qgin-free", "href": "/login", "className": "login-link bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition duration-300 text-lg"},
            "Try QGin Free"
          ),
          "\n        "
        ),
        "\n        ",
        h("div", {"className": "hidden md:block animated-element"},
          "\n            ",
          h("img", {"src": "question_photo.jpg", "alt": "AI Question Paper Generator", "className": "rounded-xl shadow-2xl", "onError": (event) => (new Function("event", "with(window){event.currentTarget.onerror=null;event.currentTarget.src='https://placehold.co/600x400/BFDBFE/1E3A8A?text=QGin+Platform';}"))(event)}),
          "\n        "
        ),
        "\n    "
      ),
      "\n\n    ",
      h("section", {"id": "features", "className": "py-16"},
        "\n        ",
        h("h2", {"className": "text-3xl font-semibold text-gray-800 text-center mb-12 animated-element"},
          "Key Features"
        ),
        "\n        ",
        h("div", {"className": "grid md:grid-cols-2 lg:grid-cols-3 gap-10"},
          "\n            ",
          h("div", {"className": "bg-white/80 backdrop-blur-md rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300 animated-element"},
            "\n                ",
            h("h3", {"className": "text-2xl font-semibold text-blue-600 mb-4"},
              "AI-Powered Question Generation"
            ),
            "\n                ",
            h("p", {"className": "text-gray-700"},
              "Generate diverse and challenging questions automatically."
            ),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "bg-white/80 backdrop-blur-md rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300 animated-element"},
            "\n                ",
            h("h3", {"className": "text-2xl font-semibold text-blue-600 mb-4"},
              "Customizable Question Types"
            ),
            "\n                ",
            h("p", {"className": "text-gray-700"},
              "Choose from multiple choice, short answer, essays, and more."
            ),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "bg-white/80 backdrop-blur-md rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300 animated-element"},
            "\n                ",
            h("h3", {"className": "text-2xl font-semibold text-blue-600 mb-4"},
              "Detailed Analytics"
            ),
            "\n                ",
            h("p", {"className": "text-gray-700"},
              "Get insights into student performance and question effectiveness."
            ),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "bg-white/80 backdrop-blur-md rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300 animated-element"},
            "\n                ",
            h("h3", {"className": "text-2xl font-semibold text-blue-600 mb-4"},
              "Time-Saving"
            ),
            "\n                ",
            h("p", {"className": "text-gray-700"},
              "Reduce question paper creation time by up to 80%. "
            ),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "bg-white/80 backdrop-blur-md rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300 animated-element"},
            "\n                ",
            h("h3", {"className": "text-2xl font-semibold text-blue-600 mb-4"},
              "Multi-Subject Support"
            ),
            "\n                ",
            h("p", {"className": "text-gray-700"},
              "Generate papers for a wide range of subjects and curricula."
            ),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "bg-white/80 backdrop-blur-md rounded-xl shadow-md p-6 hover:shadow-lg transition duration-300 animated-element"},
            "\n                ",
            h("h3", {"className": "text-2xl font-semibold text-blue-600 mb-4"},
              "Secure and Reliable"
            ),
            "\n                ",
            h("p", {"className": "text-gray-700"},
              "Your data and question papers are always safe and secure."
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n\n    ",
      h("section", {"id": "contact", "className": "py-16 bg-gradient-to-r from-teal-50 to-indigo-50 rounded-b-xl"},
        "\n        ",
        h("div", {"className": "container mx-auto px-4"},
          "\n            ",
          h("h2", {"className": "text-3xl font-semibold text-gray-800 text-center mb-12 animated-element"},
            "Contact Us"
          ),
          "\n            ",
          h("div", {"className": "bg-white/80 backdrop-blur-md rounded-xl shadow-md p-8 md:p-12"},
            "\n                ",
            h("form", {"id": "contactForm", "className": "space-y-6", "action": "https://qgin-backend-141088511442.asia-south1.run.app/contact", "method": "post"},
              "\n                    ",
              h("div", null,
                "\n                        ",
                h("label", {"htmlFor": "name", "className": "block text-gray-700 text-sm font-bold mb-2"},
                  "Name"
                ),
                "\n                        ",
                h("input", {"type": "text", "id": "name", "name": "name", "placeholder": "Your Name", "className": "shadow appearance-none border rounded-md w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline", "required": true}),
                "\n                    "
              ),
              "\n                    ",
              h("div", null,
                "\n                        ",
                h("label", {"htmlFor": "email", "className": "block text-gray-700 text-sm font-bold mb-2"},
                  "Email"
                ),
                "\n                        ",
                h("input", {"type": "email", "id": "email", "name": "email", "placeholder": "Your Email", "className": "shadow appearance-none border rounded-md w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline", "required": true}),
                "\n                    "
              ),
              "\n                    ",
              h("div", null,
                "\n                        ",
                h("label", {"htmlFor": "message", "className": "block text-gray-700 text-sm font-bold mb-2"},
                  "Message"
                ),
                "\n                        ",
                h("textarea", {"id": "message", "name": "message", "placeholder": "Your Message", "className": "shadow appearance-none border rounded-md w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-32 resize-y", "required": true}),
                "\n                    "
              ),
              "\n                    ",
              h("button", {"type": "submit", "className": "bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white px-8 py-3 rounded-full shadow-md hover:shadow-lg transition duration-300 w-full md:w-auto"},
                "Send Message"
              ),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n\n",
    h("footer", {"className": "bg-gray-800 text-white py-6 mt-10 rounded-t-xl"},
      "\n    ",
      h("div", {"className": "container mx-auto px-4 text-center"},
        "\n        ",
        h("p", null,
          "© 2024 QGin. All rights reserved."
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n\n",
    "\n",
    "\n",
    "\n\n"
  );
}

function Page_Login() {
  return h("div", {},
    "\n",
    "\n",
    "\n",
    "\n",
    h("header", {"className": "fixed-header bg-gradient-to-r from-blue-200 to-purple-300 py-4 px-6 flex justify-start items-center"},
      "\n    ",
      h("h1", {"className": "text-xl font-semibold"},
        "\n        ",
        h("a", {"href": "/", "className": "text-blue-600 hover:text-blue-700"},
          "QGin"
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n\n",
    h("div", {"className": "auth-background pt-16"},
      "\n    ",
      h("div", {"className": "card-container"},
        "\n        ",
        h("form", {"id": "loginForm"},
          "\n            ",
          h("h2", {"className": "text-center text-2xl font-semibold text-gray-800 mb-6"},
            "Login to Your Account"
          ),
          "\n            \n            ",
          h("div", {"id": "errorMessage", "className": "hidden bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4", "role": "alert"},
            "\n                ",
            h("strong", {"className": "font-bold"},
              "Error:"
            ),
            "\n                ",
            h("span", {"className": "block sm:inline", "id": "errorMessageText"}),
            "\n            "
          ),
          "\n\n            ",
          h("input", {"type": "email", "name": "username", "className": "input-field mb-4", "placeholder": "Enter your email", "required": true}),
          "\n            ",
          h("input", {"type": "password", "name": "password", "className": "input-field mb-6", "placeholder": "Enter your password", "required": true}),
          "\n\n            ",
          h("div", {"className": "flex justify-between items-center mb-4"},
            "\n                ",
            h("button", {"type": "submit", "className": "bg-blue-500 text-white font-bold py-3 px-6 rounded-md transition duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"},
              "\n                    ",
              h("span", {"id": "loginText"},
                "Login"
              ),
              "\n                    ",
              h("div", {"id": "loginSpinner", "className": "hidden animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mx-auto"}),
              "\n                "
            ),
            "\n                ",
            h("a", {"href": "/password-reset", "className": "text-blue-500 font-bold text-sm hover:text-blue-600"},
              "Forgot Password?"
            ),
            "\n            "
          ),
          "\n            ",
          h("p", {"className": "text-center text-sm text-gray-600 mb-2"},
            "Don't have an account?"
          ),
          "\n            ",
          h("a", {"href": "/register", "className": "text-blue-500 font-bold text-sm w-full py-2 text-center hover:text-blue-600 block"},
            "Register"
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n\n",
    "\n\n",
    "\n",
    "\n\n"
  );
}

function Page_passwordreset() {
  return h("div", {},
    "\n",
    "\n",
    "\n",
    "\n",
    h("div", {"className": "auth-background"},
      "\n  ",
      "\n  ",
      h("div", {"id": "messageBox", "className": "message-box"}),
      "\n\n  ",
      "\n  ",
      h("div", {"id": "passwordResetPage", "className": "card-container"},
        "\n    ",
        h("h2", {"className": "text-center text-2xl font-bold text-gray-800 mb-4"},
          "Password Reset"
        ),
        "\n    ",
        h("p", {"className": "text-center text-sm text-gray-600 mb-6"},
          "Forgot Your Password?"
        ),
        "\n    ",
        h("p", {"className": "text-center text-sm text-gray-600 mb-6"},
          "Enter your email to receive a verification code."
        ),
        "\n    ",
        h("div", {"className": "border-t border-black/10 my-6"}),
        "\n\n    ",
        h("label", {"htmlFor": "email", "className": "block text-base font-semibold text-gray-800 mb-2"},
          "Email Address"
        ),
        "\n    ",
        h("input", {"type": "email", "id": "email", "className": "input-field mb-2", "placeholder": "you@example.com"}),
        "\n    ",
        h("p", {"id": "emailError", "className": "text-red-500 text-sm mb-4 hidden"},
          "Please enter a valid email address"
        ),
        "\n\n    ",
        h("button", {"id": "sendCodeBtn", "className": "bg-blue-500 text-white font-bold py-3 px-8 rounded-lg w-full transition duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 mt-4"},
          "\n      ",
          h("span", {"id": "sendCodeText"},
            "Send Code"
          ),
          "\n      ",
          h("div", {"id": "sendCodeSpinner", "className": "hidden animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mx-auto"}),
          "\n    "
        ),
        "\n  "
      ),
      "\n\n  ",
      "\n  ",
      h("div", {"id": "otpPage", "className": "card-container hidden"},
        "\n    ",
        h("div", {"className": "absolute top-4 left-4"},
          "\n      ",
          h("button", {"id": "otpBackBtn", "className": "text-gray-800 hover:text-gray-600"},
            "\n        ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "className": "h-6 w-6", "fill": "none", "viewBox": "0 0 24 24", "stroke": "currentColor"},
              "\n          ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M15 19l-7-7 7-7"}),
              "\n        "
            ),
            "\n      "
          ),
          "\n    "
        ),
        "\n    ",
        h("h2", {"className": "text-center text-2xl font-bold text-gray-800 mb-4"},
          "Verify Code"
        ),
        "\n    ",
        h("p", {"className": "text-center text-sm text-gray-600 mb-6"},
          "Enter the 6-digit code sent to ",
          h("span", {"id": "otpEmailDisplay", "className": "font-medium"}),
          "."
        ),
        "\n    ",
        h("div", {"className": "border-t border-black/10 my-6"}),
        "\n\n    ",
        h("div", {"className": "flex justify-center space-x-2 mb-8"},
          "\n      ",
          h("input", {"type": "text", "id": "otp1", "className": "otp-field", "maxLength": "1"}),
          "\n      ",
          h("input", {"type": "text", "id": "otp2", "className": "otp-field", "maxLength": "1"}),
          "\n      ",
          h("input", {"type": "text", "id": "otp3", "className": "otp-field", "maxLength": "1"}),
          "\n      ",
          h("input", {"type": "text", "id": "otp4", "className": "otp-field", "maxLength": "1"}),
          "\n      ",
          h("input", {"type": "text", "id": "otp5", "className": "otp-field", "maxLength": "1"}),
          "\n      ",
          h("input", {"type": "text", "id": "otp6", "className": "otp-field", "maxLength": "1"}),
          "\n    "
        ),
        "\n\n    ",
        h("button", {"id": "verifyOtpBtn", "className": "bg-blue-500 text-white font-bold py-3 px-8 rounded-lg w-full transition duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"},
          "\n      ",
          h("span", {"id": "verifyOtpText"},
            "Verify & Continue"
          ),
          "\n      ",
          h("div", {"id": "verifyOtpSpinner", "className": "hidden animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mx-auto"}),
          "\n    "
        ),
        "\n\n    ",
        h("button", {"id": "resendOtpBtn", "className": "text-blue-500 font-semibold mt-5 text-sm w-full py-2 hover:text-blue-600 disabled:text-gray-400 disabled:cursor-not-allowed"},
          "Resend in ",
          h("span", {"id": "countdown"},
            "30"
          ),
          " s"
        ),
        "\n  "
      ),
      "\n\n  ",
      "\n  ",
      h("div", {"id": "setNewPasswordPage", "className": "card-container hidden"},
        "\n    ",
        h("div", {"className": "absolute top-4 left-4"},
          "\n      ",
          h("button", {"id": "setPasswordBackBtn", "className": "text-gray-800 hover:text-gray-600"},
            "\n        ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "className": "h-6 w-6", "fill": "none", "viewBox": "0 0 24 24", "stroke": "currentColor"},
              "\n          ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M15 19l-7-7 7-7"}),
              "\n        "
            ),
            "\n      "
          ),
          "\n    "
        ),
        "\n    ",
        h("h2", {"className": "text-center text-2xl font-bold text-gray-800 mb-4"},
          "Set a New Password"
        ),
        "\n    ",
        h("div", {"className": "border-t border-black/10 my-6"}),
        "\n\n    ",
        h("label", {"htmlFor": "newPassword", "className": "block text-base font-semibold text-gray-800 mb-2"},
          "New Password"
        ),
        "\n    ",
        h("input", {"type": "password", "id": "newPassword", "className": "input-field mb-4", "placeholder": "Enter your new password"}),
        "\n\n    ",
        h("label", {"htmlFor": "confirmPassword", "className": "block text-base font-semibold text-gray-800 mb-2"},
          "Confirm New Password"
        ),
        "\n    ",
        h("input", {"type": "password", "id": "confirmPassword", "className": "input-field mb-4", "placeholder": "Re-enter your new password"}),
        "\n    ",
        h("p", {"id": "confirmPasswordError", "className": "text-red-500 text-sm mb-4 hidden"},
          "Passwords do not match"
        ),
        "\n\n    ",
        h("div", {"className": "mt-4"},
          "\n      ",
          h("div", {"id": "minLengthRule", "className": "flex items-center mb-1 text-gray-700 text-sm"},
            "\n        ",
            h("span", {"className": "icon mr-2"}),
            "At least 8 characters long\n      "
          ),
          "\n      ",
          h("div", {"id": "uppercaseRule", "className": "flex items-center mb-1 text-gray-700 text-sm"},
            "\n        ",
            h("span", {"className": "icon mr-2"}),
            "Contains an uppercase letter\n      "
          ),
          "\n      ",
          h("div", {"id": "lowercaseRule", "className": "flex items-center mb-1 text-gray-700 text-sm"},
            "\n        ",
            h("span", {"className": "icon mr-2"}),
            "Contains a lowercase letter\n      "
          ),
          "\n      ",
          h("div", {"id": "digitRule", "className": "flex items-center mb-1 text-gray-700 text-sm"},
            "\n        ",
            h("span", {"className": "icon mr-2"}),
            "Contains a number\n      "
          ),
          "\n      ",
          h("div", {"id": "specialCharRule", "className": "flex items-center mb-1 text-gray-700 text-sm"},
            "\n        ",
            h("span", {"className": "icon mr-2"}),
            "Contains a special character (!@#$..)\n      "
          ),
          "\n    "
        ),
        "\n\n    ",
        h("button", {"id": "resetPasswordBtn", "className": "bg-blue-500 text-white font-bold py-3 px-8 rounded-lg w-full transition duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 mt-8 disabled:bg-gray-300 disabled:cursor-not-allowed"},
          "\n      ",
          h("span", {"id": "resetPasswordText"},
            "Reset Password"
          ),
          "\n      ",
          h("div", {"id": "resetPasswordSpinner", "className": "hidden animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mx-auto"}),
          "\n    "
        ),
        "\n  "
      ),
      "\n"
    ),
    "\n\n",
    "\n",
    "\n",
    "\n\n"
  );
}

function Page_payment_status() {
  return h("div", {className: "text-gray-800"},
    "\n",
    "\n",
    "\n",
    "\n\n    ",
    "\n    ",
    h("nav", {"className": "bg-white/80 backdrop-blur-md py-4 shadow-md sticky top-0 z-10 rounded-b-xl w-full"},
      "\n        ",
      h("div", {"className": "container mx-auto px-4 flex justify-between items-center"},
        "\n            ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n                ",
          h("a", {"href": "/", "className": "text-xl font-semibold text-blue-600"},
            "QGin"
          ),
          "\n                \n                ",
          h("nav", {"className": "hidden md:block"},
            "\n                    ",
            h("ul", {"className": "flex space-x-6 items-center"},
              "\n                        ",
              h("li", null,
                h("a", {"href": "/#features", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Features"
                )
              ),
              "\n                        ",
              h("li", null,
                h("a", {"href": "/#contact", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Contact"
                )
              ),
              "\n                        ",
              h("li", null,
                h("a", {"href": "/pricing", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Pricing"
                )
              ),
              "\n                    "
            ),
            "\n                "
          ),
          "\n            "
        ),
        "\n            \n            ",
        "\n            ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n                ",
          "\n                ",
          h("a", {"href": "/login", "id": "nav-action-button", "className": "bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"},
            "\n                    Login\n                "
          ),
          "\n                \n                ",
          "\n                ",
          h("div", {"className": "relative hidden", "id": "userMenuContainer"},
            "\n                  ",
            h("button", {"id": "userMenuButton", "type": "button", "className": "p-1.5 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"},
              "\n                    ",
              h("svg", {"xmlns": "http://www.w3.org/2000/svg", "width": "24", "height": "24", "fill": "currentColor", "className": "bi bi-person-circle text-gray-600 hover:text-blue-600", "viewBox": "0 0 16 16"},
                "\n                      ",
                h("path", {"d": "M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"}),
                "\n                      ",
                h("path", {"fillRule": "evenodd", "d": "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"}),
                "\n                    "
              ),
              "\n                  "
            ),
            "\n                  \n                  ",
            h("div", {"id": "userDropdown", "className": "origin-top-right absolute right-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none hidden z-20"},
              "\n                      ",
              "\n                      ",
              h("div", {"className": "px-4 py-3"},
                "\n                          ",
                h("p", {"className": "text-sm font-semibold text-gray-900"},
                  "Logged in as"
                ),
                "\n                          ",
                h("p", {"id": "profile-name", "className": "text-lg font-bold text-blue-600 truncate"},
                  "Loading..."
                ),
                "\n                          ",
                h("p", {"id": "profile-email", "className": "text-sm text-gray-500 truncate"},
                  "..."
                ),
                "\n                          \n                          ",
                "\n                          ",
                h("div", {"className": "mt-3 space-y-1 text-sm"},
                  "\n                              ",
                  h("div", {"className": "flex justify-between"},
                    "\n                                  ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Contact:"
                    ),
                    "\n                                  ",
                    h("span", {"id": "profile-contact", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                              "
                  ),
                  "\n                              ",
                  h("div", {"className": "flex justify-between"},
                    "\n                                  ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "DOB:"
                    ),
                    "\n                                  ",
                    h("span", {"id": "profile-dob", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                              "
                  ),
                  "\n                              ",
                  h("div", {"className": "flex justify-between"},
                    "\n                                  ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Credits:"
                    ),
                    "\n                                  ",
                    h("span", {"id": "profile-credits", "className": "font-bold text-green-600"},
                      "..."
                    ),
                    "\n                              "
                  ),
                  "\n                          "
                ),
                "\n                      "
              ),
              "\n\n                      ",
              "\n                      ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                          ",
                h("a", {"href": "/dashboard", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Dashboard"
                ),
                "\n                          ",
                h("a", {"href": "/update-profile", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Update Profile"
                ),
                "\n                      "
              ),
              "\n                      \n                      ",
              "\n                      ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                          ",
                h("a", {"href": "#", "id": "logoutButton", "className": "block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 hover:text-red-800 font-medium transition-colors", "role": "menuitem"},
                  "Logout"
                ),
                "\n                      "
              ),
              "\n                  "
            ),
            "\n                "
          ),
          "\n\n                ",
          "\n                ",
          h("button", {"id": "hamburger-btn", "className": "md:hidden text-gray-700 focus:outline-none", "aria-label": "Toggle Navigation"},
            "\n                    ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                        ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}),
              "\n                    "
            ),
            "\n                "
          ),
          "\n            "
        ),
        "\n            ",
        "\n\n        "
      ),
      "\n    "
    ),
    "\n\n    ",
    "\n    ",
    h("div", {"id": "mobile-menu", "className": "hidden fixed top-0 left-0 w-full h-full bg-gray-900/90 z-50"},
      "\n        ",
      h("div", {"className": "bg-white rounded-lg shadow-xl m-8 p-6"},
        "\n            ",
        h("div", {"className": "flex justify-end mb-4"},
          "\n                ",
          h("button", {"id": "close-menu-btn", "className": "text-gray-700 focus:outline-none", "aria-label": "Close Menu"},
            "\n                    ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                        ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 18L18 6M6 6l12 12"}),
              "\n                    "
            ),
            "\n                "
          ),
          "\n            "
        ),
        "\n            ",
        h("nav", {"className": "block"},
          "\n                ",
          h("ul", {"className": "space-y-4"},
            "\n                    ",
            h("li", null,
              h("a", {"href": "/#features", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Features"
              )
            ),
            "\n                    ",
            h("li", null,
              h("a", {"href": "/#contact", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Contact"
              )
            ),
            "\n                    ",
            h("li", null,
              h("a", {"href": "/pricing", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Pricing"
              )
            ),
            "\n                "
          ),
          "\n            "
        ),
        "\n        "
      ),
      "\n    "
    ),
    "\n    ",
    "\n\n    ",
    "\n    ",
    h("div", {"className": "container mx-auto px-4 py-12 sm:py-20"},
      "\n        ",
      h("div", {"className": "max-w-2xl mx-auto"},
        "\n            ",
        "\n            ",
        h("div", {"className": "bg-white/70 backdrop-blur-sm rounded-2xl p-8 sm:p-12 border border-gray-200 shadow-lg text-center"},
          "\n                \n                ",
          "\n                ",
          h("div", {"id": "status-container"},
            "\n                    ",
            "\n                    ",
            h("div", {"className": "flex justify-center items-center mb-4"},
              "\n                        ",
              h("svg", {"className": "animate-spin h-10 w-10 text-blue-600", "xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24"},
                "\n                            ",
                h("circle", {"className": "opacity-25", "cx": "12", "cy": "12", "r": "10", "stroke": "currentColor", "strokeWidth": "4"}),
                "\n                            ",
                h("path", {"className": "opacity-75", "fill": "currentColor", "d": "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"}),
                "\n                        "
              ),
              "\n                    "
            ),
            "\n                    ",
            h("h1", {"className": "text-2xl font-semibold text-gray-800"},
              "Verifying Payment..."
            ),
            "\n                    ",
            h("p", {"className": "text-gray-600 mt-2"},
              "Please wait while we confirm your transaction."
            ),
            "\n                "
          ),
          "\n\n            "
        ),
        "\n        "
      ),
      "\n    "
    ),
    "\n\n\n    ",
    "\n",
    "\n",
    "\n"
  );
}

function Page_pricing() {
  return h("div", {className: "text-gray-800"},
    "\n",
    "\n",
    "\n",
    "\n\n    ",
    "\n    ",
    h("nav", {"className": "bg-white/80 backdrop-blur-md py-4 shadow-md sticky top-0 z-10 rounded-b-xl w-full"},
      "\n        ",
      h("div", {"className": "container mx-auto px-4 flex justify-between items-center"},
        "\n            ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n                ",
          h("a", {"href": "/", "className": "text-xl font-semibold text-blue-600"},
            "QGin"
          ),
          "\n                \n                ",
          "\n                ",
          h("nav", {"className": "hidden md:block"},
            "\n                    ",
            h("ul", {"className": "flex space-x-6 items-center"},
              "\n                        ",
              "\n                        ",
              h("li", null,
                h("a", {"href": "/#features", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Features"
                )
              ),
              "\n                        ",
              h("li", null,
                h("a", {"href": "/#contact", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Contact"
                )
              ),
              "\n                        ",
              h("li", null,
                h("a", {"href": "/pricing", "className": "text-blue-600 font-semibold", "aria-current": "page"},
                  "Pricing"
                )
              ),
              "\n                        ",
              "\n                        ",
              h("li", null,
                h("a", {"href": "/dashboard", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Dashboard"
                )
              ),
              "\n                    "
            ),
            "\n                "
          ),
          "\n            "
        ),
        "\n            \n            ",
        "\n            ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n                ",
          "\n                ",
          h("a", {"href": "/login", "id": "nav-action-button", "className": "bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"},
            "\n                    Login\n                "
          ),
          "\n                \n                ",
          "\n                ",
          h("div", {"className": "relative hidden", "id": "userMenuContainer"},
            "\n                  ",
            h("button", {"id": "userMenuButton", "type": "button", "className": "p-1.5 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"},
              "\n                    ",
              h("svg", {"xmlns": "http://www.w3.org/2000/svg", "width": "24", "height": "24", "fill": "currentColor", "className": "bi bi-person-circle text-gray-600 hover:text-blue-600", "viewBox": "0 0 16 16"},
                "\n                      ",
                h("path", {"d": "M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"}),
                "\n                      ",
                h("path", {"fillRule": "evenodd", "d": "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"}),
                "\n                    "
              ),
              "\n                  "
            ),
            "\n                  \n                  ",
            h("div", {"id": "userDropdown", "className": "origin-top-right absolute right-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none hidden z-20"},
              "\n                      ",
              "\n                      ",
              h("div", {"className": "px-4 py-3"},
                "\n                          ",
                h("p", {"className": "text-sm font-semibold text-gray-900"},
                  "Logged in as"
                ),
                "\n                          ",
                h("p", {"id": "profile-name", "className": "text-lg font-bold text-blue-600 truncate"},
                  "Loading..."
                ),
                "\n                          ",
                h("p", {"id": "profile-email", "className": "text-sm text-gray-500 truncate"},
                  "..."
                ),
                "\n                          \n                          ",
                "\n                          ",
                h("div", {"className": "mt-3 space-y-1 text-sm"},
                  "\n                              ",
                  h("div", {"className": "flex justify-between"},
                    "\n                                  ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Contact:"
                    ),
                    "\n                                  ",
                    h("span", {"id": "profile-contact", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                              "
                  ),
                  "\n                              ",
                  h("div", {"className": "flex justify-between"},
                    "\n                                  ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "DOB:"
                    ),
                    "\n                                  ",
                    h("span", {"id": "profile-dob", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                              "
                  ),
                  "\n                              ",
                  h("div", {"className": "flex justify-between"},
                    "\n                                  ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Credits:"
                    ),
                    "\n                                  ",
                    h("span", {"id": "profile-credits", "className": "font-bold text-green-600"},
                      "..."
                    ),
                    "\n                              "
                  ),
                  "\n                          "
                ),
                "\n                      "
              ),
              "\n\n                      ",
              "\n                      ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                          ",
                h("a", {"href": "/dashboard", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Dashboard"
                ),
                "\n                          ",
                h("a", {"href": "/update-profile", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Update Profile"
                ),
                "\n                      "
              ),
              "\n                      \n                      ",
              "\n                      ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                          ",
                h("a", {"href": "#", "id": "logoutButton", "className": "block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 hover:text-red-800 font-medium transition-colors", "role": "menuitem"},
                  "Logout"
                ),
                "\n                      "
              ),
              "\n                  "
            ),
            "\n                "
          ),
          "\n\n                ",
          "\n                ",
          h("button", {"id": "hamburger-btn", "className": "md:hidden text-gray-700 focus:outline-none", "aria-label": "Toggle Navigation"},
            "\n                    ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                        ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}),
              "\n                    "
            ),
            "\n                "
          ),
          "\n            "
        ),
        "\n            ",
        "\n\n        "
      ),
      "\n    "
    ),
    "\n\n    ",
    "\n    ",
    h("div", {"id": "mobile-menu", "className": "hidden fixed top-0 left-0 w-full h-full bg-gray-900/90 z-50"},
      "\n        ",
      h("div", {"className": "bg-white rounded-lg shadow-xl m-8 p-6"},
        "\n            ",
        h("div", {"className": "flex justify-end mb-4"},
          "\n                ",
          h("button", {"id": "close-menu-btn", "className": "text-gray-700 focus:outline-none", "aria-label": "Close Menu"},
            "\n                    ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                        ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 18L18 6M6 6l12 12"}),
              "\n                    "
            ),
            "\n                "
          ),
          "\n            "
        ),
        "\n            ",
        h("nav", {"className": "block"},
          "\n                ",
          h("ul", {"className": "space-y-4"},
            "\n                    ",
            h("li", null,
              h("a", {"href": "/#features", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Features"
              )
            ),
            "\n                    ",
            h("li", null,
              h("a", {"href": "/#contact", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Contact"
              )
            ),
            "\n                    ",
            h("li", null,
              h("a", {"href": "/pricing", "className": "block text-lg text-blue-600 font-semibold", "aria-current": "page"},
                "Pricing"
              )
            ),
            "\n                    ",
            "\n                    ",
            h("li", null,
              h("a", {"href": "/dashboard", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Dashboard"
              )
            ),
            "\n                "
          ),
          "\n            "
        ),
        "\n        "
      ),
      "\n    "
    ),
    "\n    ",
    "\n\n    ",
    h("div", {"className": "container mx-auto px-4 py-12 sm:py-20"},
      "\n\n        ",
      h("header", {"className": "text-center mb-12"},
        "\n            ",
        h("h1", {"className": "text-4xl sm:text-5xl font-bold text-gray-900"},
          "\n                Find the perfect plan for you\n            "
        ),
        "\n            ",
        h("p", {"className": "mt-4 text-lg text-gray-700 max-w-2xl mx-auto"},
          "\n                Unlock powerful features for question paper generation with QGin's flexible pricing.\n            "
        ),
        "\n        "
      ),
      "\n\n        ",
      h("div", {"className": "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto"},
        "\n\n            ",
        h("div", {"className": "bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 flex flex-col h-full shadow-lg transition-transform duration-300 hover:scale-105"},
          "\n                ",
          h("h3", {"className": "text-2xl font-semibold"},
            "Free"
          ),
          "\n                ",
          h("p", {"className": "mt-4 text-gray-600 h-12"},
            "Perfect for getting started and exploring basic features."
          ),
          "\n                ",
          h("div", {"className": "mt-6"},
            "\n                    ",
            h("span", {"className": "text-5xl font-bold"},
              "₹0"
            ),
            h("br", null),
            "\n                    ",
            h("span", {"className": "text-lg text-gray-500"},
              "0/ Question Paper"
            ),
            "\n                "
          ),
          "\n                ",
          h("ul", {"className": "mt-8 space-y-4 text-gray-700 flex-grow"},
            "\n                    ",
            h("li", {"className": "flex items-center"},
              "\n                        ",
              h("svg", {"className": "w-6 h-6 text-green-500 mr-3", "fill": "none", "stroke": "currentColor", "viewBox": "0 0 24 24", "xmlns": "http://www.w3.org/2000/svg"},
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M5 13l4 4L19 7"})
              ),
              "\n                        ",
              h("span", null,
                h("span", {"className": "font-semibold"},
                  "5"
                ),
                " Question Papers"
              ),
              "\n                    "
            ),
            "\n                    ",
            h("li", {"className": "flex items-center"},
              "\n                        ",
              h("svg", {"className": "w-6 h-6 text-green-500 mr-3", "fill": "none", "stroke": "currentColor", "viewBox": "0 0 24 24", "xmlns": "http://www.w3.org/2000/svg"},
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M5 13l4 4L19 7"})
              ),
              "\n                        ",
              h("span", null,
                "Normal Support"
              ),
              "\n                    "
            ),
            "\n                "
          ),
          "\n                ",
          h("button", {"className": "mt-8 w-full bg-gray-200 text-gray-800 font-semibold py-3 rounded-lg hover:bg-gray-300 transition-colors"},
            "Get Started"
          ),
          "\n            "
        ),
        "\n\n            ",
        h("div", {"className": "bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 flex flex-col h-full shadow-lg transition-transform duration-300 hover:scale-105"},
          "\n                ",
          h("h3", {"className": "text-2xl font-semibold"},
            "Teacher"
          ),
          "\n                ",
          h("p", {"className": "mt-4 text-gray-600 h-12"},
            "Ideal for individual educators with regular needs."
          ),
          "\n                ",
          h("div", {"className": "mt-6"},
            "\n                    ",
            h("span", {"className": "text-5xl font-bold"},
              "₹50"
            ),
            h("br", null),
            "\n                    ",
            h("span", {"className": "text-lg text-gray-500"},
              "₹3.33/ Question Paper"
            ),
            "\n                "
          ),
          "\n                ",
          h("ul", {"className": "mt-8 space-y-4 text-gray-700 flex-grow"},
            "\n                    ",
            h("li", {"className": "flex items-center"},
              "\n                        ",
              h("svg", {"className": "w-6 h-6 text-green-500 mr-3", "fill": "none", "stroke": "currentColor", "viewBox": "0 0 24 24", "xmlns": "http://www.w3.org/2000/svg"},
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M5 13l4 4L19 7"})
              ),
              "\n                        ",
              h("span", null,
                h("span", {"className": "font-semibold"},
                  "15"
                ),
                " Question Papers"
              ),
              "\n                    "
            ),
            "\n                    ",
            h("li", {"className": "flex items-center"},
              "\n                        ",
              h("svg", {"className": "w-6 h-6 text-green-500 mr-3", "fill": "none", "stroke": "currentColor", "viewBox": "0 0 24 24", "xmlns": "http://www.w3.org/2000/svg"},
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M5 13l4 4L19 7"})
              ),
              "\n                        ",
              h("span", null,
                h("span", {"className": "font-semibold"},
                  "Priority"
                ),
                " Support"
              ),
              "\n                    "
            ),
            "\n                "
          ),
          "\n                ",
          h("button", {"onClick": (event) => (new Function("event", "with(window){buyPlan('Teacher', 5000)}"))(event), "className": "mt-8 w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors"},
            "Buy Now"
          ),
          "\n            "
        ),
        "\n\n            ",
        h("div", {"className": "bg-white/70 backdrop-blur-sm rounded-2xl p-8 border-2 border-blue-500 relative flex flex-col h-full featured-shadow shadow-2xl transition-transform duration-300 hover:scale-105"},
          "\n                 ",
          h("span", {"className": "absolute top-0 -translate-y-1/2 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase left-1/2 -translate-x-1/2"},
            "Most Popular ⭐"
          ),
          "\n                ",
          h("h3", {"className": "text-2xl font-semibold"},
            "Professor"
          ),
          "\n                ",
          h("p", {"className": "mt-4 text-gray-600 h-12"},
            "For the power user who needs more capacity and features."
          ),
          "\n                ",
          h("div", {"className": "mt-6"},
            "\n                    ",
            h("span", {"className": "text-5xl font-bold"},
              "₹100"
            ),
            h("br", null),
            "\n                    ",
            h("span", {"className": "text-lg text-gray-500"},
              "₹2/ Question Paper"
            ),
            "\n                "
          ),
          "\n                ",
          h("ul", {"className": "mt-8 space-y-4 text-gray-700 flex-grow"},
            "\n                    ",
            h("li", {"className": "flex items-center"},
              "\n                        ",
              h("svg", {"className": "w-6 h-6 text-green-500 mr-3", "fill": "none", "stroke": "currentColor", "viewBox": "0 0 24 24", "xmlns": "http://www.w3.org/2000/svg"},
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M5 13l4 4L19 7"})
              ),
              "\n                        ",
              h("span", null,
                h("span", {"className": "font-semibold"},
                  "50"
                ),
                " Question Papers"
              ),
              "\n                    "
            ),
            "\n                    ",
            h("li", {"className": "flex items-center"},
              "\n                        ",
              h("svg", {"className": "w-6 h-6 text-green-500 mr-3", "fill": "none", "stroke": "currentColor", "viewBox": "0 0 24 24", "xmlns": "http://www.w3.org/2000/svg"},
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M5 13l4 4L19 7"})
              ),
              "\n                        ",
              h("span", null,
                h("span", {"className": "font-semibold"},
                  "Priority"
                ),
                " Support"
              ),
              "\n                    "
            ),
            "\n                "
          ),
          "\n                ",
          h("button", {"onClick": (event) => (new Function("event", "with(window){buyPlan('Professor', 10000)}"))(event), "className": "mt-8 w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors"},
            "Buy Now"
          ),
          "\n            "
        ),
        "\n\n            ",
        h("div", {"className": "bg-white/70 backdrop-blur-sm rounded-2xl p-8 border border-gray-200 flex flex-col h-full shadow-lg transition-transform duration-300 hover:scale-105"},
          "\n                ",
          h("h3", {"className": "text-2xl font-semibold"},
            "Institute"
          ),
          "\n                ",
          h("p", {"className": "mt-4 text-gray-600 h-12"},
            "For organizations and teams with high volume needs."
          ),
          "\n                ",
          h("div", {"className": "mt-6"},
            "\n                    ",
            h("span", {"className": "text-5xl font-bold"},
              "₹500"
            ),
            h("br", null),
            "\n                    ",
            h("span", {"className": "text-lg text-gray-500"},
              "₹1.25/ Question Paper"
            ),
            "\n                "
          ),
          "\n                ",
          h("ul", {"className": "mt-8 space-y-4 text-gray-700 flex-grow"},
            "\n                    ",
            h("li", {"className": "flex items-center"},
              "\n                        ",
              h("svg", {"className": "w-6 h-6 text-green-500 mr-3", "fill": "none", "stroke": "currentColor", "viewBox": "0 0 24 24", "xmlns": "http://www.w3.org/2000/svg"},
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M5 13l4 4L19 7"})
              ),
              "\n                        ",
              h("span", null,
                h("span", {"className": "font-semibold"},
                  "400"
                ),
                " Question Papers"
              ),
              "\n                    "
            ),
            "\n                    ",
            h("li", {"className": "flex items-center"},
              "\n                        ",
              h("svg", {"className": "w-6 h-6 text-green-500 mr-3", "fill": "none", "stroke": "currentColor", "viewBox": "0 0 24 24", "xmlns": "http://www.w3.org/2000/svg"},
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M5 13l4 4L19 7"})
              ),
              "\n                        ",
              h("span", null,
                h("span", {"className": "font-semibold"},
                  "Priority"
                ),
                " Support"
              ),
              "\n                    "
            ),
            "\n                "
          ),
          "\n                ",
          h("button", {"onClick": (event) => (new Function("event", "with(window){buyPlan('Institute', 50000)}"))(event), "className": "mt-8 w-full bg-blue-500 text-white font-semibold py-3 rounded-lg hover:bg-blue-600 transition-colors"},
            "Buy Now"
          ),
          "\n            "
        ),
        "\n\n        "
      ),
      "\n    "
    ),
    "\n    \n    ",
    "\n    ",
    h("div", {"id": "messageModal", "className": "fixed inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center hidden z-50"},
      "\n        ",
      h("div", {"className": "bg-white rounded-lg p-8 shadow-xl max-w-sm w-full text-center"},
        "\n            ",
        h("h3", {"id": "modalTitle", "className": "text-2xl font-bold"}),
        "\n            ",
        h("p", {"id": "modalMessage", "className": "mt-4 text-gray-600"}),
        "\n            ",
        "\n            ",
        h("button", {"id": "modalCloseButton", "onClick": (event) => (new Function("event", "with(window){closeModal()}"))(event), "className": "mt-6 w-full bg-gray-800 text-white font-semibold py-2 rounded-lg hover:bg-gray-900 transition-colors"},
          "Close"
        ),
        "\n            ",
        h("button", {"id": "modalLoginButton", "onClick": (event) => (new Function("event", "with(window){window.location.href='/login'}"))(event), "className": "mt-6 w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors hidden"},
          "Login"
        ),
        "\n        "
      ),
      "\n    "
    ),
    "\n\n\n    ",
    "\n",
    "\n",
    "\n"
  );
}

function Page_prompt() {
  return h("div", {className: "text-gray-800"},
    "\n",
    "\n",
    "\n",
    " ",
    "\n\n",
    "\n",
    h("nav", {"className": "bg-white/80 backdrop-blur-md py-4 shadow-md sticky top-0 z-10 rounded-b-xl w-full"},
      "\n    ",
      h("div", {"className": "container mx-auto px-4 flex justify-between items-center"},
        "\n        ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n            ",
          h("a", {"href": "/", "className": "text-xl font-semibold text-blue-600"},
            "QGin"
          ),
          "\n            \n            ",
          "\n            ",
          h("nav", {"className": "hidden md:block"},
            "\n                ",
            h("ul", {"className": "flex space-x-6 items-center"},
              "\n                    ",
              h("li", null,
                h("a", {"href": "/#features", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Features"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/#contact", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Contact"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/pricing", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Pricing"
                )
              ),
              "\n                    ",
              "\n                    ",
              h("li", null,
                h("a", {"href": "/dashboard", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Dashboard"
                )
              ),
              " \n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        \n        ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n            ",
          "\n            ",
          h("a", {"href": "/login", "id": "nav-action-button", "className": "bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"},
            "\n                Login\n            "
          ),
          "\n            \n            ",
          "\n            ",
          h("div", {"className": "relative hidden", "id": "userMenuContainer"},
            "\n              ",
            h("button", {"id": "userMenuButton", "type": "button", "className": "p-1.5 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"},
              "\n                ",
              h("svg", {"xmlns": "http://www.w3.org/2000/svg", "width": "24", "height": "24", "fill": "currentColor", "className": "bi bi-person-circle text-gray-600 hover:text-blue-600", "viewBox": "0 0 16 16"},
                "\n                  ",
                h("path", {"d": "M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"}),
                "\n                  ",
                h("path", {"fillRule": "evenodd", "d": "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"}),
                "\n                "
              ),
              "\n              "
            ),
            "\n              \n              ",
            h("div", {"id": "userDropdown", "className": "origin-top-right absolute right-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none hidden z-20"},
              "\n                  ",
              "\n                  ",
              h("div", {"className": "px-4 py-3"},
                "\n                      ",
                h("p", {"className": "text-sm font-semibold text-gray-900"},
                  "Logged in as"
                ),
                "\n                      ",
                h("p", {"id": "profile-name", "className": "text-lg font-bold text-blue-600 truncate"},
                  "Loading..."
                ),
                "\n                      ",
                h("p", {"id": "profile-email", "className": "text-sm text-gray-500 truncate"},
                  "..."
                ),
                "\n                      \n                      ",
                "\n                      ",
                h("div", {"className": "mt-3 space-y-1 text-sm"},
                  "\n                          ",
                  h("div", {"className": "flex justify-between"},
                    "\n                              ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Contact:"
                    ),
                    "\n                              ",
                    h("span", {"id": "profile-contact", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                          "
                  ),
                  "\n                          ",
                  h("div", {"className": "flex justify-between"},
                    "\n                              ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "DOB:"
                    ),
                    "\n                              ",
                    h("span", {"id": "profile-dob", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                          "
                  ),
                  "\n                          ",
                  h("div", {"className": "flex justify-between"},
                    "\n                              ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Credits:"
                    ),
                    "\n                              ",
                    h("span", {"id": "profile-credits", "className": "font-bold text-green-600"},
                      "..."
                    ),
                    "\n                          "
                  ),
                  "\n                      "
                ),
                "\n                  "
              ),
              "\n\n                  ",
              "\n                  ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                      ",
                h("a", {"href": "/dashboard", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Dashboard"
                ),
                "\n                      ",
                h("a", {"href": "/update-profile", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Update Profile"
                ),
                "\n                  "
              ),
              "\n                  \n                  ",
              "\n                  ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                      ",
                h("a", {"href": "#", "id": "logoutButton", "className": "block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 hover:text-red-800 font-medium transition-colors", "role": "menuitem"},
                  "Logout"
                ),
                "\n                  "
              ),
              "\n              "
            ),
            "\n            "
          ),
          "\n\n            ",
          "\n            ",
          h("button", {"id": "hamburger-btn", "className": "md:hidden text-gray-700 focus:outline-none", "aria-label": "Toggle Navigation"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n  "
    ),
    "\n",
    "\n\n",
    "\n",
    h("div", {"id": "mobile-menu", "className": "hidden fixed top-0 left-0 w-full h-full bg-gray-900/90 z-50"},
      "\n    ",
      h("div", {"className": "bg-white rounded-lg shadow-xl m-8 p-6"},
        "\n        ",
        h("div", {"className": "flex justify-end mb-4"},
          "\n            ",
          h("button", {"id": "close-menu-btn", "className": "text-gray-700 focus:outline-none", "aria-label": "Close Menu"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 18L18 6M6 6l12 12"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        ",
        h("nav", {"className": "block"},
          "\n            ",
          h("ul", {"className": "space-y-4"},
            "\n                ",
            h("li", null,
              h("a", {"href": "/#features", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Features"
              )
            ),
            "\n                ",
            h("li", null,
              h("a", {"href": "/#contact", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Contact"
              )
            ),
            "\n                ",
            h("li", null,
              h("a", {"href": "/pricing", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Pricing"
              )
            ),
            "\n                ",
            "\n                ",
            h("li", null,
              h("a", {"href": "/dashboard", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Dashboard"
              )
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n",
    "\n\n",
    h("h2", {"className": "text-3xl font-semibold text-gray-900 mb-8 mt-12"},
      "Generate a Question Paper"
    ),
    "\n",
    h("form", {"id": "myForm", "className": "bg-white rounded-lg shadow-md p-8"},
      "\n    ",
      h("div", null,
        "\n        ",
        h("label", {"htmlFor": "level", "className": "block text-sm font-semibold text-gray-700 mb-2"},
          "Level:"
        ),
        "\n        ",
        h("input", {"type": "text", "id": "level", "name": "level", "placeholder": "Enter Course/Standard", "required": true, "className": "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"}),
        "\n    "
      ),
      "\n\n    ",
      h("div", null,
        "\n        ",
        h("label", {"htmlFor": "subject", "className": "block text-sm font-semibold text-gray-700 mb-2"},
          "Subject:"
        ),
        "\n        ",
        h("input", {"type": "text", "id": "subject", "name": "subject", "placeholder": "Enter Subject", "required": true, "className": "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"}),
        "\n    "
      ),
      "\n\n    ",
      h("div", null,
        "\n        ",
        h("label", {"htmlFor": "topic", "className": "block text-sm font-semibold text-gray-700 mb-2"},
          "Topic:"
        ),
        "\n        ",
        h("input", {"type": "text", "id": "topic", "name": "topic", "placeholder": "Enter Paper/Topic", "required": true, "className": "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"}),
        "\n    "
      ),
      "\n\n    ",
      h("div", null,
        "\n        ",
        h("label", {"htmlFor": "difficulty", "className": "block text-sm font-semibold text-gray-700 mb-2"},
          "Difficulty Level:"
        ),
        "\n        ",
        h("input", {"type": "text", "id": "difficulty", "name": "difficulty", "placeholder": "Enter Difficulty Level", "required": true, "className": "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"}),
        "\n    "
      ),
      "\n\n    ",
      h("div", null,
        "\n        ",
        h("label", {"htmlFor": "mcq_count", "className": "block text-sm font-semibold text-gray-700 mb-2"},
          "Number of Short Questions:"
        ),
        "\n        ",
        h("input", {"type": "number", "id": "mcq_count", "name": "mcq_count", "placeholder": "Enter number", "required": true, "className": "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"}),
        "\n    "
      ),
      "\n\n    ",
      h("div", null,
        "\n        ",
        h("label", {"htmlFor": "mcq_marks", "className": "block text-sm font-semibold text-gray-700 mb-2"},
          "Marks per Short Questions:"
        ),
        "\n        ",
        h("input", {"type": "number", "id": "mcq_marks", "name": "mcq_marks", "placeholder": "Enter marks", "required": true, "className": "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"}),
        "\n    "
      ),
      "\n\n    ",
      h("div", null,
        "\n        ",
        h("label", {"htmlFor": "long_count", "className": "block text-sm font-semibold text-gray-700 mb-2"},
          "Number of Long Questions:"
        ),
        "\n        ",
        h("input", {"type": "number", "id": "long_count", "name": "long_count", "placeholder": "Enter number", "required": true, "className": "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"}),
        "\n    "
      ),
      "\n\n    ",
      h("div", null,
        "\n        ",
        h("label", {"htmlFor": "long_marks", "className": "block text-sm font-semibold text-gray-700 mb-2"},
          "Marks per Long Question:"
        ),
        "\n        ",
        h("input", {"type": "number", "id": "long_marks", "name": "long_marks", "placeholder": "Enter marks", "required": true, "className": "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"}),
        "\n    "
      ),
      "\n\n    ",
      h("div", null,
        "\n        ",
        h("label", {"htmlFor": "description", "className": "block text-sm font-semibold text-gray-700 mb-2"},
          "Description:"
        ),
        "\n        ",
        h("textarea", {"id": "description", "name": "description", "rows": "5", "cols": "40", "className": "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"}),
        "\n    "
      ),
      "\n\n    ",
      h("div", {"className": "flex items-center"},
        "\n        ",
        h("input", {"type": "submit", "value": "Generate Paper", "id": "submit-button", "className": "mt-6 bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white px-6 py-2 rounded-full shadow-md hover:shadow-lg transition duration-300 w-full md:w-auto cursor-pointer"}),
        "\n        ",
        h("div", {"id": "loader", "className": "loader mt-6"}),
        "\n    "
      ),
      "\n    \n    ",
      "\n    ",
      h("div", {"id": "error-message", "className": "text-red-600 font-semibold mt-4 hidden"}),
      "\n\n"
    ),
    "\n\n",
    "\n\n",
    "\n",
    "\n\n"
  );
}

function Page_register() {
  return h("div", {},
    "\n",
    "\n",
    "\n",
    "\n",
    h("div", {"className": "auth-background"},
      "\n    ",
      h("div", {"id": "messageBox", "className": "message-box"}),
      "\n\n    ",
      h("div", {"id": "passwordResetPage", "className": "card-container"},
        "\n        ",
        h("h2", {"className": "text-center text-2xl font-bold text-gray-800 mb-4"},
          "New Registration"
        ),
        "\n        ",
        h("p", {"className": "text-center text-sm text-gray-600 mb-6"},
          "Not An Existing User?"
        ),
        "\n        ",
        h("p", {"className": "text-center text-sm text-gray-600 mb-6"},
          "Enter your email to receive a verification code."
        ),
        "\n        ",
        h("div", {"className": "border-t border-black/10 my-6"}),
        "\n\n        ",
        h("label", {"htmlFor": "email", "className": "block text-base font-semibold text-gray-800 mb-2"},
          "Email Address"
        ),
        "\n        ",
        h("input", {"type": "email", "id": "email", "className": "input-field mb-2", "placeholder": "you@example.com"}),
        "\n        ",
        h("p", {"id": "emailError", "className": "text-red-500 text-sm mb-4 hidden"},
          "Please enter a valid email address"
        ),
        "\n\n        ",
        h("button", {"id": "sendCodeBtn", "className": "bg-blue-500 text-white font-bold py-3 px-8 rounded-lg w-full transition duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 mt-4"},
          "\n            ",
          h("span", {"id": "sendCodeText"},
            "Send Code"
          ),
          "\n            ",
          h("div", {"id": "sendCodeSpinner", "className": "hidden animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mx-auto"}),
          "\n        "
        ),
        "\n    "
      ),
      "\n\n    ",
      h("div", {"id": "otpPage", "className": "card-container hidden"},
        "\n        ",
        h("div", {"className": "absolute top-4 left-4"},
          "\n            ",
          h("button", {"id": "otpBackBtn", "className": "text-gray-800 hover:text-gray-600"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "className": "h-6 w-6", "fill": "none", "viewBox": "0 0 24 24", "stroke": "currentColor"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M15 19l-7-7 7-7"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        ",
        h("h2", {"className": "text-center text-2xl font-bold text-gray-800 mb-4"},
          "Verify Code"
        ),
        "\n        ",
        h("p", {"className": "text-center text-sm text-gray-600 mb-6"},
          "Enter the 6-digit code sent to ",
          h("span", {"id": "otpEmailDisplay", "className": "font-medium"}),
          "."
        ),
        "\n        ",
        h("div", {"className": "border-t border-black/10 my-6"}),
        "\n\n        ",
        h("div", {"className": "flex justify-center space-x-2 mb-8"},
          "\n            ",
          h("input", {"type": "text", "id": "otp1", "className": "otp-field", "maxLength": "1"}),
          "\n            ",
          h("input", {"type": "text", "id": "otp2", "className": "otp-field", "maxLength": "1"}),
          "\n            ",
          h("input", {"type": "text", "id": "otp3", "className": "otp-field", "maxLength": "1"}),
          "\n            ",
          h("input", {"type": "text", "id": "otp4", "className": "otp-field", "maxLength": "1"}),
          "\n            ",
          h("input", {"type": "text", "id": "otp5", "className": "otp-field", "maxLength": "1"}),
          "\n            ",
          h("input", {"type": "text", "id": "otp6", "className": "otp-field", "maxLength": "1"}),
          "\n        "
        ),
        "\n\n        ",
        h("button", {"id": "verifyOtpBtn", "className": "bg-blue-500 text-white font-bold py-3 px-8 rounded-lg w-full transition duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"},
          "\n            ",
          h("span", {"id": "verifyOtpText"},
            "Verify & Continue"
          ),
          "\n            ",
          h("div", {"id": "verifyOtpSpinner", "className": "hidden animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mx-auto"}),
          "\n        "
        ),
        "\n\n        ",
        h("button", {"id": "resendOtpBtn", "className": "text-blue-500 font-semibold mt-5 text-sm w-full py-2 hover:text-blue-600 disabled:text-gray-400 disabled:cursor-not-allowed"},
          "Resend in ",
          h("span", {"id": "countdown"},
            "30"
          ),
          " s"
        ),
        "\n    "
      ),
      "\n\n    ",
      h("div", {"id": "setNewPasswordPage", "className": "card-container hidden"},
        "\n        ",
        h("div", {"className": "absolute top-4 left-4"},
          "\n            ",
          h("button", {"id": "setPasswordBackBtn", "className": "text-gray-800 hover:text-gray-600"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "className": "h-6 w-6", "fill": "none", "viewBox": "0 0 24 24", "stroke": "currentColor"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M15 19l-7-7 7-7"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        ",
        h("h2", {"className": "text-center text-2xl font-bold text-gray-800 mb-4"},
          "Set a Password"
        ),
        "\n        ",
        h("div", {"className": "border-t border-black/10 my-6"}),
        "\n\n        ",
        h("label", {"htmlFor": "newPassword", "className": "block text-base font-semibold text-gray-800 mb-2"},
          "Set Password"
        ),
        "\n        ",
        h("input", {"type": "password", "id": "newPassword", "className": "input-field mb-4", "placeholder": "Enter your password"}),
        "\n\n        ",
        h("label", {"htmlFor": "confirmPassword", "className": "block text-base font-semibold text-gray-800 mb-2"},
          "Confirm Password"
        ),
        "\n        ",
        h("input", {"type": "password", "id": "confirmPassword", "className": "input-field mb-4", "placeholder": "Re-enter your password", "name": "password"}),
        "\n        ",
        h("p", {"id": "confirmPasswordError", "className": "text-red-500 text-sm mb-4 hidden"},
          "Passwords do not match"
        ),
        "\n\n        ",
        h("div", {"className": "mt-4"},
          "\n            ",
          h("div", {"id": "minLengthRule", "className": "flex items-center mb-1 text-gray-700 text-sm"},
            "\n                ",
            h("span", {"className": "icon mr-2"}),
            "At least 8 characters long\n            "
          ),
          "\n            ",
          h("div", {"id": "uppercaseRule", "className": "flex items-center mb-1 text-gray-700 text-sm"},
            "\n                ",
            h("span", {"className": "icon mr-2"}),
            "Contains an uppercase letter\n            "
          ),
          "\n            ",
          h("div", {"id": "lowercaseRule", "className": "flex items-center mb-1 text-gray-700 text-sm"},
            "\n                ",
            h("span", {"className": "icon mr-2"}),
            "Contains a lowercase letter\n            "
          ),
          "\n            ",
          h("div", {"id": "digitRule", "className": "flex items-center mb-1 text-gray-700 text-sm"},
            "\n                ",
            h("span", {"className": "icon mr-2"}),
            "Contains a number\n            "
          ),
          "\n            ",
          h("div", {"id": "specialCharRule", "className": "flex items-center mb-1 text-gray-700 text-sm"},
            "\n                ",
            h("span", {"className": "icon mr-2"}),
            "Contains a special character (!@#$..)\n            "
          ),
          "\n        "
        ),
        "\n\n        ",
        h("button", {"id": "resetPasswordBtn", "className": "bg-blue-500 text-white font-bold py-3 px-8 rounded-lg w-full transition duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 mt-8 disabled:bg-gray-300 disabled:cursor-not-allowed"},
          "\n            ",
          h("span", {"id": "resetPasswordText"},
            "Set Password & Continue"
          ),
          "\n            ",
          h("div", {"id": "resetPasswordSpinner", "className": "hidden animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mx-auto"}),
          "\n        "
        ),
        "\n    "
      ),
      "\n\n    ",
      h("div", {"id": "userDetailsPage", "className": "card-container hidden"},
        "\n        ",
        h("div", {"className": "absolute top-4 left-4"},
          "\n            ",
          h("button", {"id": "userDetailsBackBtn", "className": "text-gray-800 hover:text-gray-600"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "className": "h-6 w-6", "fill": "none", "viewBox": "0 0 24 24", "stroke": "currentColor"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "strokeWidth": "2", "d": "M15 19l-7-7 7-7"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        ",
        h("h2", {"className": "text-center text-2xl font-bold text-gray-800 mb-4"},
          "Almost There!"
        ),
        "\n        ",
        h("p", {"className": "text-center text-sm text-gray-600 mb-6"},
          "Please provide a few more details to complete your profile."
        ),
        "\n        ",
        h("div", {"className": "border-t border-black/10 my-6"}),
        "\n\n        ",
        h("label", {"htmlFor": "fullName", "className": "block text-base font-semibold text-gray-800 mb-2"},
          "Full Name"
        ),
        "\n        ",
        h("input", {"type": "text", "id": "fullName", "className": "input-field mb-4", "placeholder": "Enter your full name"}),
        "\n        ",
        h("p", {"id": "fullNameError", "className": "text-red-500 text-sm mb-4 hidden"},
          "Please enter your name"
        ),
        "\n\n        ",
        h("label", {"htmlFor": "dateOfBirth", "className": "block text-base font-semibold text-gray-800 mb-2"},
          "Date of Birth"
        ),
        "\n        ",
        h("input", {"type": "date", "id": "dateOfBirth", "className": "input-field mb-4"}),
        "\n        ",
        h("p", {"id": "dobError", "className": "text-red-500 text-sm mb-4 hidden"},
          "Please select your date of birth"
        ),
        "\n\n        ",
        h("label", {"htmlFor": "contactNumber", "className": "block text-base font-semibold text-gray-800 mb-2"},
          "Contact Number (Optional)"
        ),
        "\n        ",
        h("input", {"type": "tel", "id": "contactNumber", "className": "input-field mb-4", "placeholder": "Enter your contact number"}),
        "\n\n        ",
        h("button", {"id": "registerUserBtn", "className": "bg-blue-500 text-white font-bold py-3 px-8 rounded-lg w-full transition duration-300 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 mt-8"},
          "\n            ",
          h("span", {"id": "registerUserText"},
            "Complete Registration"
          ),
          "\n            ",
          h("div", {"id": "registerUserSpinner", "className": "hidden animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mx-auto"}),
          "\n        "
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n\n",
    "\n",
    "\n"
  );
}

function Page_result() {
  return h("div", {},
    "\n",
    "\n",
    "\n",
    "\n\n",
    "\n",
    h("nav", {"className": "bg-white/80 backdrop-blur-md py-4 shadow-md sticky top-0 z-10 rounded-b-xl w-full"},
      "\n    ",
      h("div", {"className": "container mx-auto px-4 flex justify-between items-center"},
        "\n        ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n            ",
          h("a", {"href": "/", "className": "text-xl font-semibold text-blue-600"},
            "QGin"
          ),
          "\n            \n            ",
          "\n            ",
          h("nav", {"className": "hidden md:block"},
            "\n                ",
            h("ul", {"className": "flex space-x-6 items-center"},
              "\n                    ",
              h("li", null,
                h("a", {"href": "/#features", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Features"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/#contact", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Contact"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/pricing", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Pricing"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/dashboard", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Dashboard"
                )
              ),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        \n        ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n            ",
          "\n            ",
          h("a", {"href": "/login", "id": "nav-action-button", "className": "bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"},
            "\n                Login\n            "
          ),
          "\n            \n            ",
          "\n            ",
          h("div", {"className": "relative hidden", "id": "userMenuContainer"},
            "\n              ",
            h("button", {"id": "userMenuButton", "type": "button", "className": "p-1.5 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"},
              "\n                ",
              h("svg", {"xmlns": "http://www.w3.org/2000/svg", "width": "24", "height": "24", "fill": "currentColor", "className": "bi bi-person-circle text-gray-600 hover:text-blue-600", "viewBox": "0 0 16 16"},
                "\n                  ",
                h("path", {"d": "M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"}),
                "\n                  ",
                h("path", {"fillRule": "evenodd", "d": "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"}),
                "\n                "
              ),
              "\n              "
            ),
            "\n              \n              ",
            h("div", {"id": "userDropdown", "className": "origin-top-right absolute right-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none hidden z-20"},
              "\n                  ",
              "\n                  ",
              h("div", {"className": "px-4 py-3"},
                "\n                      ",
                h("p", {"className": "text-sm font-semibold text-gray-900"},
                  "Logged in as"
                ),
                "\n                      ",
                h("p", {"id": "profile-name", "className": "text-lg font-bold text-blue-600 truncate"},
                  "Loading..."
                ),
                "\n                      ",
                h("p", {"id": "profile-email", "className": "text-sm text-gray-500 truncate"},
                  "..."
                ),
                "\n                      \n                      ",
                "\n                      ",
                h("div", {"className": "mt-3 space-y-1 text-sm"},
                  "\n                          ",
                  h("div", {"className": "flex justify-between"},
                    "\n                              ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Contact:"
                    ),
                    "\n                              ",
                    h("span", {"id": "profile-contact", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                          "
                  ),
                  "\n                          ",
                  h("div", {"className": "flex justify-between"},
                    "\n                              ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "DOB:"
                    ),
                    "\n                              ",
                    h("span", {"id": "profile-dob", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                          "
                  ),
                  "\n                          ",
                  h("div", {"className": "flex justify-between"},
                    "\n                              ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Credits:"
                    ),
                    "\n                              ",
                    h("span", {"id": "profile-credits", "className": "font-bold text-green-600"},
                      "..."
                    ),
                    "\n                          "
                  ),
                  "\n                      "
                ),
                "\n                  "
              ),
              "\n\n                  ",
              "\n                  ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                      ",
                h("a", {"href": "/dashboard", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Dashboard"
                ),
                "\n                      ",
                h("a", {"href": "/update-profile", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Update Profile"
                ),
                "\n                  "
              ),
              "\n                  \n                  ",
              "\n                  ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                      ",
                h("a", {"href": "#", "id": "logoutButton", "className": "block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 hover:text-red-800 font-medium transition-colors", "role": "menuitem"},
                  "Logout"
                ),
                "\n                  "
              ),
              "\n              "
            ),
            "\n            "
          ),
          "\n\n            ",
          "\n            ",
          h("button", {"id": "hamburger-btn", "className": "md:hidden text-gray-700 focus:outline-none", "aria-label": "Toggle Navigation"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n  "
    ),
    "\n",
    "\n\n",
    "\n",
    h("div", {"id": "mobile-menu", "className": "hidden fixed top-0 left-0 w-full h-full bg-gray-900/90 z-50"},
      "\n    ",
      h("div", {"className": "bg-white rounded-lg shadow-xl m-8 p-6"},
        "\n        ",
        h("div", {"className": "flex justify-end mb-4"},
          "\n            ",
          h("button", {"id": "close-menu-btn", "className": "text-gray-700 focus:outline-none", "aria-label": "Close Menu"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 18L18 6M6 6l12 12"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        ",
        h("nav", {"className": "block"},
          "\n            ",
          h("ul", {"className": "space-y-4"},
            "\n                ",
            h("li", null,
              h("a", {"href": "/#features", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Features"
              )
            ),
            "\n                ",
            h("li", null,
              h("a", {"href": "/#contact", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Contact"
              )
            ),
            "\n                ",
            h("li", null,
              h("a", {"href": "/pricing", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Pricing"
              )
            ),
            "\n                ",
            h("li", null,
              h("a", {"href": "/dashboard", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Dashboard"
              )
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n",
    "\n\n",
    "\n",
    h("div", {"id": "editor-container"},
      "\n    ",
      h("div", {"id": "toolbar"},
        "\n        ",
        h("span", {"className": "ql-formats"},
          h("select", {"className": "ql-font"}),
          h("select", {"className": "ql-size"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-bold"}),
          h("button", {"className": "ql-italic"}),
          h("button", {"className": "ql-underline"}),
          h("button", {"className": "ql-strike"})
        ),
        h("span", {"className": "ql-formats"},
          h("select", {"className": "ql-color"}),
          h("select", {"className": "ql-background"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-script", "value": "sub"}),
          h("button", {"className": "ql-script", "value": "super"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-header", "value": "1"}),
          h("button", {"className": "ql-header", "value": "2"}),
          h("button", {"className": "ql-blockquote"}),
          h("button", {"className": "ql-code-block"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-list", "value": "ordered"}),
          h("button", {"className": "ql-list", "value": "bullet"}),
          h("button", {"className": "ql-indent", "value": "-1"}),
          h("button", {"className": "ql-indent", "value": "+1"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-direction", "value": "rtl"}),
          h("select", {"className": "ql-align"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-link"}),
          h("button", {"className": "ql-image"}),
          h("button", {"className": "ql-video"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-clean"})
        ),
        "\n    "
      ),
      "\n    ",
      h("div", {"id": "editor"}),
      "\n    ",
      h("div", {"className": "mt-4 flex justify-end space-x-4"},
        "\n        ",
        h("button", {"id": "exportPdfButton", "className": "bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2 rounded-md"},
          "Export to PDF"
        ),
        "\n        ",
        h("button", {"id": "regenerate", "className": "bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 rounded-md"},
          "Regenerate Response"
        ),
        "\n        ",
        h("button", {"id": "saveButton", "className": "bg-blue-500 hover:bg-blue-600 text-white font-semibold px-5 py-2 rounded-md"},
          "Save"
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n\n\n",
    h("div", {"id": "saveModal", "className": "fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 hidden z-50"},
      "\n    ",
      h("div", {"className": "bg-white p-6 rounded-xl w-full max-w-md"},
        "\n        ",
        h("h2", {"className": "text-lg font-bold mb-4"},
          "Save Project Details"
        ),
        "\n        ",
        h("form", {"id": "saveForm"},
          "\n            ",
          h("input", {"type": "hidden", "name": "id", "id": "projectId"}),
          "\n            ",
          h("div", {"className": "mb-3"},
            "\n                ",
            h("label", {"className": "block font-medium"},
              "Name"
            ),
            "\n                ",
            h("input", {"type": "text", "name": "name", "required": true, "className": "w-full border border-gray-300 rounded-md px-3 py-2"}),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "mb-3"},
            "\n                ",
            h("label", {"className": "block font-medium"},
              "Author"
            ),
            "\n                ",
            h("input", {"type": "text", "name": "author", "required": true, "className": "w-full border border-gray-300 rounded-md px-3 py-2"}),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "mb-3"},
            "\n                ",
            h("label", {"className": "block font-medium"},
              "Duration (in minutes)"
            ),
            "\n                ",
            h("input", {"type": "number", "name": "duration", "required": true, "className": "w-full border border-gray-300 rounded-md px-3 py-2"}),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "flex justify-end space-x-4 mt-4"},
            "\n                ",
            h("button", {"type": "button", "id": "cancelModal", "className": "bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-md"},
              "Cancel"
            ),
            "\n                ",
            h("button", {"type": "submit", "className": "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"},
              "Submit"
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n\n",
    "\n",
    "\n",
    "\n",
    "\n",
    "\n"
  );
}

function Page_result1() {
  return h("div", {},
    "\n",
    "\n",
    "\n",
    "\n\n",
    "\n",
    h("nav", {"className": "bg-white/80 backdrop-blur-md py-4 shadow-md sticky top-0 z-10 rounded-b-xl w-full"},
      "\n    ",
      h("div", {"className": "container mx-auto px-4 flex justify-between items-center"},
        "\n        ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n            ",
          h("a", {"href": "/", "className": "text-xl font-semibold text-blue-600"},
            "QGin"
          ),
          "\n            \n            ",
          "\n            ",
          h("nav", {"className": "hidden md:block"},
            "\n                ",
            h("ul", {"className": "flex space-x-6 items-center"},
              "\n                    ",
              h("li", null,
                h("a", {"href": "/#features", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Features"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/#contact", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Contact"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/pricing", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Pricing"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/dashboard", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Dashboard"
                )
              ),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        \n        ",
        h("div", {"className": "flex items-center space-x-6"},
          "\n            ",
          "\n            ",
          h("a", {"href": "/login", "id": "nav-action-button", "className": "bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"},
            "\n                Login\n            "
          ),
          "\n            \n            ",
          "\n            ",
          h("div", {"className": "relative hidden", "id": "userMenuContainer"},
            "\n              ",
            h("button", {"id": "userMenuButton", "type": "button", "className": "p-1.5 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"},
              "\n                ",
              h("svg", {"xmlns": "http://www.w3.org/2000/svg", "width": "24", "height": "24", "fill": "currentColor", "className": "bi bi-person-circle text-gray-600 hover:text-blue-600", "viewBox": "0 0 16 16"},
                "\n                  ",
                h("path", {"d": "M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"}),
                "\n                  ",
                h("path", {"fillRule": "evenodd", "d": "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"}),
                "\n                "
              ),
              "\n              "
            ),
            "\n              \n              ",
            h("div", {"id": "userDropdown", "className": "origin-top-right absolute right-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none hidden z-20"},
              "\n                  ",
              "\n                  ",
              h("div", {"className": "px-4 py-3"},
                "\n                      ",
                h("p", {"className": "text-sm font-semibold text-gray-900"},
                  "Logged in as"
                ),
                "\n                      ",
                h("p", {"id": "profile-name", "className": "text-lg font-bold text-blue-600 truncate"},
                  "Loading..."
                ),
                "\n                      ",
                h("p", {"id": "profile-email", "className": "text-sm text-gray-500 truncate"},
                  "..."
                ),
                "\n                      \n                      ",
                "\n                      ",
                h("div", {"className": "mt-3 space-y-1 text-sm"},
                  "\n                          ",
                  h("div", {"className": "flex justify-between"},
                    "\n                              ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Contact:"
                    ),
                    "\n                              ",
                    h("span", {"id": "profile-contact", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                          "
                  ),
                  "\n                          ",
                  h("div", {"className": "flex justify-between"},
                    "\n                              ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "DOB:"
                    ),
                    "\n                              ",
                    h("span", {"id": "profile-dob", "className": "text-gray-800"},
                      "..."
                    ),
                    "\n                          "
                  ),
                  "\n                          ",
                  h("div", {"className": "flex justify-between"},
                    "\n                              ",
                    h("span", {"className": "text-gray-600 font-medium"},
                      "Credits:"
                    ),
                    "\n                              ",
                    h("span", {"id": "profile-credits", "className": "font-bold text-green-600"},
                      "..."
                    ),
                    "\n                          "
                  ),
                  "\n                      "
                ),
                "\n                  "
              ),
              "\n\n                  ",
              "\n                  ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                      ",
                h("a", {"href": "/dashboard", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Dashboard"
                ),
                "\n                      ",
                h("a", {"href": "/update-profile", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                  "Update Profile"
                ),
                "\n                  "
              ),
              "\n                  \n                  ",
              "\n                  ",
              h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                "\n                      ",
                h("a", {"href": "#", "id": "logoutButton", "className": "block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 hover:text-red-800 font-medium transition-colors", "role": "menuitem"},
                  "Logout"
                ),
                "\n                  "
              ),
              "\n              "
            ),
            "\n            "
          ),
          "\n\n            ",
          "\n            ",
          h("button", {"id": "hamburger-btn", "className": "md:hidden text-gray-700 focus:outline-none", "aria-label": "Toggle Navigation"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n  "
    ),
    "\n",
    "\n\n",
    "\n",
    h("div", {"id": "mobile-menu", "className": "hidden fixed top-0 left-0 w-full h-full bg-gray-900/90 z-50"},
      "\n    ",
      h("div", {"className": "bg-white rounded-lg shadow-xl m-8 p-6"},
        "\n        ",
        h("div", {"className": "flex justify-end mb-4"},
          "\n            ",
          h("button", {"id": "close-menu-btn", "className": "text-gray-700 focus:outline-none", "aria-label": "Close Menu"},
            "\n                ",
            h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
              "\n                    ",
              h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 18L18 6M6 6l12 12"}),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n        ",
        h("nav", {"className": "block"},
          "\n            ",
          h("ul", {"className": "space-y-4"},
            "\n                ",
            h("li", null,
              h("a", {"href": "/#features", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Features"
              )
            ),
            "\n                ",
            h("li", null,
              h("a", {"href": "/#contact", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Contact"
              )
            ),
            "\n                ",
            h("li", null,
              h("a", {"href": "/pricing", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Pricing"
              )
            ),
            "\n                ",
            h("li", null,
              h("a", {"href": "/dashboard", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                "Dashboard"
              )
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n",
    "\n\n",
    "\n",
    h("div", {"id": "editor-container"},
      "\n    ",
      h("div", {"id": "toolbar"},
        "\n        ",
        h("span", {"className": "ql-formats"},
          h("select", {"className": "ql-font"}),
          h("select", {"className": "ql-size"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-bold"}),
          h("button", {"className": "ql-italic"}),
          h("button", {"className": "ql-underline"}),
          h("button", {"className": "ql-strike"})
        ),
        h("span", {"className": "ql-formats"},
          h("select", {"className": "ql-color"}),
          h("select", {"className": "ql-background"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-script", "value": "sub"}),
          h("button", {"className": "ql-script", "value": "super"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-header", "value": "1"}),
          h("button", {"className": "ql-header", "value": "2"}),
          h("button", {"className": "ql-blockquote"}),
          h("button", {"className": "ql-code-block"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-list", "value": "ordered"}),
          h("button", {"className": "ql-list", "value": "bullet"}),
          h("button", {"className": "ql-indent", "value": "-1"}),
          h("button", {"className": "ql-indent", "value": "+1"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-direction", "value": "rtl"}),
          h("select", {"className": "ql-align"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-link"}),
          h("button", {"className": "ql-image"}),
          h("button", {"className": "ql-video"})
        ),
        h("span", {"className": "ql-formats"},
          h("button", {"className": "ql-clean"})
        ),
        "\n    "
      ),
      "\n    ",
      h("div", {"id": "editor"}),
      "\n     ",
      h("div", {"className": "mt-4 flex justify-end space-x-4"},
        "\n        ",
        h("button", {"id": "exportPdfButton", "className": "bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2 rounded-md"},
          "Export to PDF"
        ),
        "\n        ",
        h("button", {"id": "saveButton", "className": "bg-blue-500 hover:bg-blue-600 text-white font-semibold px-5 py-2 rounded-md"},
          "Save"
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n\n\n",
    h("div", {"id": "saveModal", "className": "fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 hidden z-50"},
      "\n    ",
      h("div", {"className": "bg-white p-6 rounded-xl w-full max-w-md"},
        "\n        ",
        h("h2", {"className": "text-lg font-bold mb-4"},
          "Save Project Details"
        ),
        "\n        ",
        h("form", {"id": "saveForm"},
          "\n            ",
          h("div", {"className": "mb-3"},
            "\n                ",
            h("label", {"className": "block font-medium"},
              "Name"
            ),
            "\n                ",
            h("input", {"type": "text", "name": "name", "required": true, "className": "w-full border border-gray-300 rounded-md px-3 py-2"}),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "mb-3"},
            "\n                ",
            h("label", {"className": "block font-medium"},
              "Author"
            ),
            "\n                ",
            h("input", {"type": "text", "name": "author", "required": true, "className": "w-full border border-gray-300 rounded-md px-3 py-2"}),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "mb-3"},
            "\n                ",
            h("label", {"className": "block font-medium"},
              "Duration (in minutes)"
            ),
            "\n                ",
            h("input", {"type": "number", "name": "duration", "required": true, "className": "w-full border border-gray-300 rounded-md px-3 py-2"}),
            "\n            "
          ),
          "\n            ",
          h("input", {"type": "hidden", "name": "id", "id": "projectId"}),
          "\n            ",
          h("div", {"className": "flex justify-end space-x-4 mt-4"},
            "\n                ",
            h("button", {"type": "button", "id": "cancelModal", "className": "bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-md"},
              "Cancel"
            ),
            "\n                ",
            h("button", {"type": "submit", "className": "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"},
              "Submit"
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n"
    ),
    "\n\n",
    "\n",
    "\n",
    "\n",
    "\n",
    "\n"
  );
}

function Page_update_profile() {
  return h("div", {className: "text-gray-800"},
    "\n",
    "\n",
    "\n",
    "\n\n",
    h("div", {"className": "flex flex-col flex-grow min-h-screen"},
      "\n\n    ",
      "\n    ",
      h("nav", {"className": "bg-white/80 backdrop-blur-md py-4 shadow-md sticky top-0 z-10 rounded-b-xl w-full"},
        "\n        ",
        h("div", {"className": "container mx-auto px-4 flex justify-between items-center"},
          "\n            ",
          h("div", {"className": "flex items-center space-x-6"},
            "\n                ",
            h("a", {"href": "/", "className": "text-xl font-semibold text-blue-600"},
              "QGin"
            ),
            "\n                ",
            h("nav", {"className": "hidden md:block"},
              "\n                    ",
              h("ul", {"className": "flex space-x-6 items-center"},
                "\n                        ",
                h("li", null,
                  h("a", {"href": "/#features", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                    "Features"
                  )
                ),
                "\n                        ",
                h("li", null,
                  h("a", {"href": "/#contact", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                    "Contact"
                  )
                ),
                "\n                        ",
                h("li", null,
                  h("a", {"href": "/pricing", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                    "Pricing"
                  )
                ),
                "\n                        ",
                h("li", null,
                  h("a", {"href": "/dashboard", "className": "text-gray-700 hover:text-blue-600 transition duration-300"},
                    "Dashboard"
                  )
                ),
                "\n                    "
              ),
              "\n                "
            ),
            "\n            "
          ),
          "\n            ",
          h("div", {"className": "flex items-center space-x-6"},
            "\n                ",
            h("a", {"href": "/login", "id": "nav-action-button", "className": "bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"},
              "Login"
            ),
            "\n                ",
            h("div", {"className": "relative hidden", "id": "userMenuContainer"},
              "\n                    ",
              h("button", {"id": "userMenuButton", "type": "button", "className": "p-1.5 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"},
                "\n                        ",
                h("svg", {"xmlns": "http://www.w3.org/2000/svg", "width": "24", "height": "24", "fill": "currentColor", "className": "bi bi-person-circle text-gray-600 hover:text-blue-600", "viewBox": "0 0 16 16"},
                  h("path", {"d": "M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"}),
                  h("path", {"fillRule": "evenodd", "d": "M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"})
                ),
                "\n                    "
              ),
              "\n                    ",
              h("div", {"id": "userDropdown", "className": "origin-top-right absolute right-0 mt-2 w-64 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none hidden z-20"},
                "\n                        ",
                h("div", {"className": "px-4 py-3"},
                  "\n                            ",
                  h("p", {"className": "text-sm font-semibold text-gray-900"},
                    "Logged in as"
                  ),
                  "\n                            ",
                  h("p", {"id": "profile-name", "className": "text-lg font-bold text-blue-600 truncate"},
                    "Loading..."
                  ),
                  "\n                            ",
                  h("p", {"id": "profile-email", "className": "text-sm text-gray-500 truncate"},
                    "..."
                  ),
                  "\n                            ",
                  h("div", {"className": "mt-3 space-y-1 text-sm"},
                    "\n                                ",
                    h("div", {"className": "flex justify-between"},
                      h("span", {"className": "text-gray-600 font-medium"},
                        "Contact:"
                      ),
                      h("span", {"id": "profile-contact", "className": "text-gray-800"},
                        "..."
                      )
                    ),
                    "\n                                ",
                    h("div", {"className": "flex justify-between"},
                      h("span", {"className": "text-gray-600 font-medium"},
                        "DOB:"
                      ),
                      h("span", {"id": "profile-dob", "className": "text-gray-800"},
                        "..."
                      )
                    ),
                    "\n                                ",
                    h("div", {"className": "flex justify-between"},
                      h("span", {"className": "text-gray-600 font-medium"},
                        "Credits:"
                      ),
                      h("span", {"id": "profile-credits", "className": "font-bold text-green-600"},
                        "..."
                      )
                    ),
                    "\n                            "
                  ),
                  "\n                        "
                ),
                "\n                        ",
                h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                  "\n                            ",
                  h("a", {"href": "/dashboard", "className": "block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 font-medium transition-colors", "role": "menuitem"},
                    "Dashboard"
                  ),
                  "\n                            ",
                  h("a", {"href": "/update-profile", "className": "block px-4 py-2 text-sm text-blue-600 font-semibold", "aria-current": "page", "role": "menuitem"},
                    "Update Profile"
                  ),
                  "\n                        "
                ),
                "\n                        ",
                h("div", {"className": "py-1 border-t border-gray-200", "role": "none"},
                  "\n                            ",
                  h("a", {"href": "#", "id": "logoutButton", "className": "block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 hover:text-red-800 font-medium transition-colors", "role": "menuitem"},
                    "Logout"
                  ),
                  "\n                        "
                ),
                "\n                    "
              ),
              "\n                "
            ),
            "\n                ",
            h("button", {"id": "hamburger-btn", "className": "md:hidden text-gray-700 focus:outline-none", "aria-label": "Toggle Navigation"},
              "\n                    ",
              h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"})
              ),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n\n    ",
      "\n    ",
      h("div", {"id": "mobile-menu", "className": "hidden fixed top-0 left-0 w-full h-full bg-gray-900/90 z-50"},
        "\n        ",
        h("div", {"className": "bg-white rounded-lg shadow-xl m-8 p-6"},
          "\n            ",
          h("div", {"className": "flex justify-end mb-4"},
            "\n                ",
            h("button", {"id": "close-menu-btn", "className": "text-gray-700 focus:outline-none", "aria-label": "Close Menu"},
              "\n                    ",
              h("svg", {"xmlns": "http://www.w3.org/2000/svg", "fill": "none", "viewBox": "0 0 24 24", "strokeWidth": "1.5", "stroke": "currentColor", "className": "w-6 h-6"},
                h("path", {"strokeLinecap": "round", "strokeLinejoin": "round", "d": "M6 18L18 6M6 6l12 12"})
              ),
              "\n                "
            ),
            "\n            "
          ),
          "\n            ",
          h("nav", {"className": "block"},
            "\n                ",
            h("ul", {"className": "space-y-4"},
              "\n                    ",
              h("li", null,
                h("a", {"href": "/#features", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Features"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/#contact", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Contact"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/pricing", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Pricing"
                )
              ),
              "\n                    ",
              h("li", null,
                h("a", {"href": "/dashboard", "className": "block text-lg text-gray-700 hover:text-blue-600 transition duration-300"},
                  "Dashboard"
                )
              ),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n\n    ",
      "\n    ",
      h("main", {"className": "container mx-auto px-4 py-12 flex-grow"},
        "\n        ",
        h("div", {"className": "max-w-xl mx-auto bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8"},
          "\n            ",
          h("h2", {"className": "text-2xl font-bold text-gray-900 mb-6 text-center"},
            "Update Your Profile"
          ),
          "\n\n            ",
          "\n            ",
          h("div", {"id": "message-area", "className": "mb-4 text-center"}),
          "\n\n            ",
          h("form", {"id": "updateForm", "novalidate": true},
            "\n                ",
            "\n                ",
            h("div", {"className": "mb-4"},
              "\n                    ",
              h("label", {"htmlFor": "update-name", "className": "block text-sm font-medium text-gray-700 mb-1"},
                "Name"
              ),
              "\n                    ",
              h("input", {"type": "text", "id": "update-name", "name": "name", "className": "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"}),
              "\n                "
            ),
            "\n                ",
            h("div", {"className": "mb-4"},
              "\n                    ",
              h("label", {"htmlFor": "update-dob", "className": "block text-sm font-medium text-gray-700 mb-1"},
                "Date of Birth"
              ),
              "\n                    ",
              h("input", {"type": "date", "id": "update-dob", "name": "dob", "className": "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"}),
              "\n                "
            ),
            "\n                ",
            h("div", {"className": "mb-4"},
              "\n                    ",
              h("label", {"htmlFor": "update-contact", "className": "block text-sm font-medium text-gray-700 mb-1"},
                "Contact Number"
              ),
              "\n                    ",
              h("input", {"type": "tel", "id": "update-contact", "name": "contact", "pattern": "[0-9]{10,15}", "title": "Enter a valid phone number (10-15 digits)", "className": "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"}),
              "\n                "
            ),
            "\n\n                ",
            "\n                ",
            h("div", {"className": "mt-6 text-center"},
              "\n                     ",
              h("button", {"type": "button", "id": "send-otp-button", "className": "w-full sm:w-auto inline-flex items-center justify-center px-6 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"},
                "\n                        Send OTP to Verify\n                        ",
                h("div", {"id": "otp-loader", "className": "loader ml-2"}),
                "\n                    "
              ),
              "\n                "
            ),
            "\n\n                ",
            "\n                ",
            h("div", {"id": "otp-section", "className": "mt-6 border-t pt-6 hidden"},
              "\n                    ",
              h("div", {"className": "mb-4"},
                "\n                        ",
                h("label", {"htmlFor": "otp-input", "className": "block text-sm font-medium text-gray-700 mb-1"},
                  "Enter OTP"
                ),
                "\n                        ",
                h("input", {"type": "text", "id": "otp-input", "name": "otp", "inputmode": "numeric", "pattern": "[0-9]*", "className": "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500", "placeholder": "Enter OTP received via email"}),
                "\n                    "
              ),
              "\n                    ",
              h("button", {"type": "button", "id": "validate-otp-button", "className": "w-full sm:w-auto inline-flex items-center justify-center px-6 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"},
                "\n                        Validate OTP\n                         ",
                h("div", {"id": "validate-loader", "className": "loader ml-2"}),
                "\n                    "
              ),
              "\n                "
            ),
            "\n\n                ",
            "\n                ",
            h("div", {"className": "mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t pt-6"},
              "\n                    ",
              h("button", {"type": "submit", "id": "submit-button", "className": "w-full sm:w-auto inline-flex items-center justify-center px-6 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors hidden"},
                " ",
                "\n                        Save Changes\n                        ",
                h("div", {"id": "loader", "className": "loader ml-2"}),
                "\n                    "
              ),
              "\n                    ",
              h("a", {"href": "/password-reset", "className": "w-full sm:w-auto text-center px-6 py-2 border border-gray-300 rounded-md shadow-sm text-base font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"},
                "\n                        Change Password\n                    "
              ),
              "\n                "
            ),
            "\n            "
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n\n    ",
      "\n    ",
      h("footer", {"className": "bg-gray-800 text-white py-6 mt-auto rounded-t-xl"},
        "\n        ",
        h("div", {"className": "container mx-auto px-4 text-center"},
          "\n            ",
          h("p", null,
            "© 2024 QGin. All rights reserved."
          ),
          "\n        "
        ),
        "\n    "
      ),
      "\n\n"
    ),
    "\n\n",
    "\n\n",
    "\n",
    "\n\n"
  );
}

export function ConvertedMarkup({ page }: { page: string }) { switch(page) {
case "dashboard": return h(Page_dashboard);
case "error": return h(Page_error);
case "index": return h(Page_index);
case "login": return h(Page_Login);
case "password-reset": return h(Page_passwordreset);
case "payment-status": return h(Page_payment_status);
case "pricing": return h(Page_pricing);
case "prompt": return h(Page_prompt);
case "register": return h(Page_register);
case "result": return h(Page_result);
case "result1": return h(Page_result1);
case "update-profile": return h(Page_update_profile);
default: return null; }}
