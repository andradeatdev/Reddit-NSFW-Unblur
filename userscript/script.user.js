// ==UserScript==
// @name            Reddit NSFW Unblur
// @namespace       https://greasyfork.org/users/821661
// @version         6.0.0
// @description     Unblur nsfw in Shreddit
// @author          hdyzen
//
// @match           https://sh.reddit.com/*
// @match           https://www.reddit.com/*
// @match           https://www.reddittorjg6rue252oqsxryoxengawnmo46qy4kyii5wtqnwfj4ooad.onion/*
//
// @run-at          document-start
// @icon            https://cdn.jsdelivr.net/gh/zenstorage/Reddit-NSFW-Unblur/assets/icon.png
//
// @grant           GM_setValue
// @grant           GM_getValue
// @grant           GM_addStyle
//
// @copyright       2024-2026 hdyzen (andradeatdev) — https://github.com/andradeatdev/Reddit-NSFW-Unblur
// @license         GPL-3.0
// @homepage        https://github.com/andradeatdev/Reddit-NSFW-Unblur
// ==/UserScript==

const config = {
    get global() {
        return GM_getValue("global", true);
    },
    get nsfw() {
        return GM_getValue("nsfw", true);
    },
    get spoiler() {
        return GM_getValue("spoiler", false);
    },
};

const popup = {
    HTML:  /* html */`
      <div id="status"></div>

      <div id="container-toggle">
          <label for="toggle">
              <input id="toggle" name="global" type="checkbox" />
              <svg viewBox="0 0 24 24">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M13 3C13 2.44772 12.5523 2 12 2C11.4477 2 11 2.44772 11 3V12C11 12.5523 11.4477 13 12 13C12.5523 13 13 12.5523 13 12V3ZM8.6092 5.8744C9.09211 5.60643 9.26636 4.99771 8.99839 4.5148C8.73042 4.03188 8.12171 3.85763 7.63879 4.1256C4.87453 5.65948 3 8.61014 3 12C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12C21 8.66747 19.1882 5.75928 16.5007 4.20465C16.0227 3.92811 15.4109 4.09147 15.1344 4.56953C14.8579 5.04759 15.0212 5.65932 15.4993 5.93586C17.5942 7.14771 19 9.41027 19 12C19 15.866 15.866 19 12 19C8.13401 19 5 15.866 5 12C5 9.3658 6.45462 7.06997 8.6092 5.8744Z"></path>
              </svg>
          </label>
      </div>

      <form id="selected-ops">
          <label for="toggle-nsfw">
              <input type="checkbox" name="nsfw" id="toggle-nsfw" />
              <span class="slider"></span>
              <span class="slider-label">Unblur NSFW</span>
          </label>

          <label for="toggle-spoiler">
              <input type="checkbox" name="spoiler" id="toggle-spoiler" />
              <span class="slider"></span>
              <span class="slider-label">Unblur Spoiler</span>
          </label>
      </form>
    `,

    CSS: /* css */`
        :host {
            anchor-name: --rnu-trigger;

            font-weight: initial !important;
            cursor: initial !important;
            line-height: initial !important;
            padding-inline: 9px !important;
        }

        #rnu-menu {
            position-anchor: --rnu-trigger;

            inset: auto;
            margin: 0;
            padding: 0;

            right: anchor(right);
            top: anchor(bottom);

            background-color: #1f1b19;
            border: none;

            font-family: system-ui, sans-serif;
            font-size: 28px;
            transition: 0.3s ease;

            &:has(input#toggle:not(:checked)) {
                color: #bdafa5;

                & #status::before {
                    content: 'OFF';
                }

                & #selected-ops input:checked + .slider {
                    background-color: hsl(15, 61%, 59%);
                    &::before {
                        background-color: hsl(17, 75%, 40%);
                    }
                }
            }
        }

        #rnu-menu * {
            box-sizing: border-box;

            color: #d1c2b7;
        }

        #rnu-trigger {
            display: flex;

            padding: 0;

            background: none;
            border:none;
        }

        #status {
            padding: 10px;
            width: 100%;
            text-align: center;
            background-color: rgba(255, 255, 255, 0.03);

            &::before {
                content: 'ON';
            }
        }

        #container-toggle {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 80px;
            font-size: 16px;
        }

        #toggle {
            display: none;

            & + svg {
                transition: 0.1s ease;
                cursor: pointer;
                width: 4rem;
                height: auto;
                padding: 5px;
                border-radius: 10px;
                fill: #cc6b47;
                &:hover {
                    fill: #db683e;
                    background-color: rgba(255, 255, 255, 0.1);
                }
            }

            &:checked + svg {
                fill: #ff3e00;
            }
        }

        #selected-ops {
            font-size: 16px;
            padding: 10px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 8px;
            --slider-height: 1.4rem;
            --slider-width: 2.4rem;
            --slider-radius: 20px;
            --slider-background: rgba(255, 255, 255, 0.1);
            --slider-active-background: #ff7f55;
            --slider-thumb-size: 1rem;
            --slider-thum-offset: 0.2rem;
            --slider-thumb-background: rgba(202, 57, 0, 0.801);
        }

        #selected-ops > label {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 0.5em;
            cursor: pointer;
            user-select: none;

            & input {
                display: none;
                &:checked + .slider {
                    background-color: var(--slider-active-background);
                    &::before {
                        scale: 1.15;
                        left: calc(var(--slider-width) - var(--slider-thumb-size) - var(--slider-thum-offset));
                        background-color: var(--slider-thumb-background);
                    }
                }
            }

            & .slider-label {
                width: 7rem;
            }

            & .slider {
                position: relative;
                display: flex;
                align-items: center;
                height: var(--slider-height);
                width: var(--slider-width);
                border-radius: var(--slider-radius);
                background-color: var(--slider-background);
                transition: 0.1s ease;

                &::before {
                    content: '';
                    position: absolute;
                    border-radius: inherit;
                    height: var(--slider-thumb-size);
                    width: var(--slider-thumb-size);
                    left: var(--slider-thum-offset);
                    background-color: var(--slider-background);
                    transition: 0.3s ease;
                }
            }
        }
    `,

    menu() {
        const container = document.createElement("div");

        container.id = "rnu-menu";
        container.setAttribute("popover", "");
        container.innerHTML = `
            <style>${this.CSS}</style>
            ${this.HTML}
        `;

        for (const key in config) {
            container.querySelector(`[name="${CSS.escape(key)}"]`).checked = config[key];
        }

        container.addEventListener("input", ({ target }) => {
            GM_setValue(target.name, target.checked);
            location.reload();
        });

        return container;
    },

    trigger() {
        const button = document.createElement("button");

        button.id = "rnu-trigger";
        button.setAttribute("popovertarget", "rnu-menu");

        button.innerHTML = `
            <svg width="20" height="20" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24">
                <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>
        `;

        return button;
    },

    async mount() {
        const host = document.createElement("div");
        const shadow = host.attachShadow({ mode: "open" });

        host.className = `
            no-underline hover:no-underline active:no-underline
            button button-medium button-plain
            inline-flex items-center justify-center
        `.trim();

        shadow.append(this.trigger(), this.menu());

        elements.defined("shreddit-app", ({ self, call }) => {
            const result = call();
            let actions;

            if (self.getAttribute("user-logged-in") === "true") actions = self.querySelector(":scope :is(reddit-header-action-items, reddit-header-small) nav > :last-child > .flex");
            else if (self.getAttribute("microapp-pool") === "logged-out") actions = self.querySelector(":scope :is(reddit-header-action-items, reddit-header-small) nav > :last-child");

            console.log("self", self, actions);
            if (actions) actions.prepend(host);

            return result;
        }, { property: "updated" });
    },
};

const elements = {
    async defined(name, callback, options = {}) {
        const { properties = "render" } = options;

        const element = await customElements.whenDefined(name);
        const proto = element.prototype;

        for (const property of [properties].flat()) {
            const target = proto[property];

            if (typeof target !== "function") {
                throw new TypeError(`${name}.${property} is not a function`);
            }

            Object.defineProperty(proto, property, {
                writable: true,
                configurable: true,
                value: new Proxy(target, {
                    apply(target, self, args) {
                        const call = (args = []) => Reflect.apply(target, self, args);
                        return callback({ target, self, args, call });
                    },
                }),
            });
        }
    },
};

const unblur = {
    CSS: /* css */ `
        body {
            overflow: revert !important;
            pointer-events: revert !important;
        }

        #blocking-modal,
        #nsfw-qr-dialog,
        #configured-xpromo-blocking_xpromo_nsfw_blocking,
        body > [style*='backdrop-filter'],
        #configured-xpromo-blocking_xpromo_nsfw_blocking_desktop,
        #configured-xpromo-blocking_xpromo_nsfw_blocking_desktop_cms,
        #configured-xpromo-mweb3x_feeds_blocking_xpromo_lo_page_fade,
        .configured-xpromo.configured-xpromo-bottom-sheet,
        .configured-xpromo {
            display: none !important;
        }

        [slot="post-media-container"] .relative {
            height: 100% !important;
        }
    `,

    init() {
        document.documentElement.insertAdjacentHTML("beforeend", `<style>${this.CSS}</style>`);

        popup.mount();
        this.blockers();

        console.log("config:");
        console.log("[global]:", config.global);
        console.log("[nsfw]:", config.nsfw);
        console.log("[spoiler]:", config.spoiler);

        if (!config.global) return;

        this.search();
        this.reveal();
    },

    async search() {
        const over18 = await cookieStore.get("over18");
        if (over18) return;

        await cookieStore.set({
            name: "over18",
            value: "1",
            path: "/",
            domain: "reddit.com",
        });

        if (location.pathname === "/search/") location.reload();
    },

    blockers() {
        elements.defined("configured-xpromo-modal", ({ self, call }) => {
            const datasets = ["blocking_xpromo_nsfw_blocking", "blocking_xpromo_nsfw_blocking_desktop", "blocking_xpromo_nsfw_blocking_desktop_cms"];
            const isNsfwModal = datasets.some(e => self.dataset.faceplateTrackingContext.includes(e));
            if (isNsfwModal) return;

            return call();
        }, { properties: "showModal" });

        elements.defined("xpromo-nsfw-blocking-container", ({ self }) => {
            self.shadowRoot?.append(document.createElement("slot"));
        }, { properties: "update" });

        elements.defined("shreddit-embed", ({ self, call }) => {
            if (!self.mounted && typeof self.setupEmbed === "function") self.setupEmbed();
            return call();
        }, { properties: "update" });
    },

    reveal() {
        // Feed/Subreddit/Post
        elements.defined("shreddit-blurred-container", ({ self, call }) => {
            if (config[self.reason] === true) self.blurred = false;
            return call();
        });

        // Mini cards in subreddit
        elements.defined("community-highlight-card", ({ self, call }) => {
            if (config.nsfw) self.isBlurred = false;
            return call();
        });

        // Blur gate cards in subreddit
        elements.defined("devvit2-blur-gate", ({ self, call }) => {
            if (config.nsfw) self._blur = false;
            return call();
        }, { properties: "update" });

        // Inline text spoilers
        elements.defined("shreddit-spoiler", ({ self, call }) => {
            if (config.spoiler) self.revealed = true;
            return call();
        });

        // Search results
        elements.defined("faceplate-img", ({ self, call }) => {
            const isNsfw = self.closest(`[click-events="search/click/post"][data-faceplate-tracking-context*='"nsfw":true']`);
            const isSpoiler = self.closest(`[click-events="search/click/post"][data-faceplate-tracking-context*='"spoiler":true']`);

            if (isNsfw && config.nsfw || isSpoiler && config.spoiler) {
                self.classList.remove("thumbnail-blur");
            }

            return call();
        });

        // Post
        elements.defined("reddit-pdp-right-rail-post", ({ self, call }) => {
            const result = call();
            const isSpoiler = self.querySelector("[icon-name='caution-fill']");
            const isNsfw = self.querySelector("[icon-name='nsfw-fill']");

            if (isNsfw && config.nsfw || isSpoiler && config.spoiler) {
                self.querySelector(`:scope [data-testid="post-thumbnail"] img`)?.removeAttribute("style");
                self.querySelector(".thumbnail-shadow")?.remove();
            }

            return result;
        });
    },
};

unblur.init();