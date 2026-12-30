import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const READY: Record<string, string> = {
  "/": ".device-screen ion-segment",
  "/componentes": ".filter-bar",
  "/recetas": ".recipe-tabs",
  "/laboratorio": ".lab-panel",
  "/como-funciona": "#arquitectura",
  "/no-existe": ".state-page",
};

const ROUTES = ["/", "/componentes", "/recetas", "/laboratorio", "/como-funciona"] as const;

const ROUTE_META: Record<
  (typeof ROUTES)[number],
  { title: string; description: RegExp; canonical: string }
> = {
  "/": {
    title: "Ionic UI Lab — Next.js 16 + Ionic 9 + TypeScript",
    description: /Ejemplo interactivo de Next\.js 16/,
    canonical: "https://with-ionic-typescript.vercel.app",
  },
  "/componentes": {
    title: "Componentes · Ionic UI Lab",
    description: /Galería viva de más de 25 componentes Ionic 9/,
    canonical: "https://with-ionic-typescript.vercel.app/componentes",
  },
  "/recetas": {
    title: "Recetas · Ionic UI Lab",
    description: /Tres patrones interactivos con Ionic y React/,
    canonical: "https://with-ionic-typescript.vercel.app/recetas",
  },
  "/laboratorio": {
    title: "Laboratorio · Ionic UI Lab",
    description: /Estudio de tema para Ionic/,
    canonical: "https://with-ionic-typescript.vercel.app/laboratorio",
  },
  "/como-funciona": {
    title: "Cómo funciona · Ionic UI Lab",
    description: /Guía de integración de Next\.js 16 App Router con Ionic 9/,
    canonical: "https://with-ionic-typescript.vercel.app/como-funciona",
  },
};

const errorsByPage = new WeakMap<Page, string[]>();

async function open(
  page: Page,
  path: string,
  options: { theme?: "light" | "dark"; viewport?: { width: number; height: number } } = {},
): Promise<void> {
  if (options.viewport) await page.setViewportSize(options.viewport);
  await page.goto(path, { waitUntil: "networkidle" });
  await expect(page.locator("h1").first()).toBeVisible();
  const ready = READY[path];
  if (ready) await page.locator(ready).first().waitFor({ state: "visible" });
  if (options.theme === "dark") {
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.locator(".theme-toggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  }
  await page.waitForTimeout(150);
}

function demoCard(page: Page, title: string) {
  return page
    .locator(".demo-card")
    .filter({ has: page.getByRole("heading", { level: 3, name: title, exact: true }) });
}

async function toastText(page: Page): Promise<string> {
  return page.locator("ion-toast").evaluateAll((elements) =>
    elements
      .filter((element) => !element.classList.contains("overlay-hidden"))
      .map((element) => element.shadowRoot?.textContent ?? "")
      .join(" "),
  );
}

async function setRangeValue(page: Page, selector: string, value: number): Promise<void> {
  await page.locator(selector).evaluate((element, nextValue) => {
    const input = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    setter?.call(input, String(nextValue));
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  }, value);
}

async function expectNoAxe(page: Page): Promise<void> {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForTimeout(350);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const summary = results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    nodes: violation.nodes.slice(0, 4).map((node) => ({
      target: node.target,
      summary: node.failureSummary?.slice(0, 220),
    })),
  }));
  expect(summary, JSON.stringify(summary, null, 2)).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  errorsByPage.set(page, errors);
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
});

test.afterEach(async ({ page }) => {
  const errors = (errorsByPage.get(page) ?? []).filter(
    (error) => !/Failed to load resource.*404/.test(error),
  );
  expect(errors, errors.join("\n")).toEqual([]);
});

for (const path of ROUTES) {
  test(`metadatos y estructura de ${path}`, async ({ page }) => {
    await open(page, path);
    const meta = ROUTE_META[path];
    await expect(page).toHaveTitle(meta.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      meta.description,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", meta.canonical);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /\/og-image\.png$/,
    );
    await expect(page.locator("html")).toHaveAttribute("lang", "es-CO");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main#contenido")).toBeVisible();
    await expect(page.locator("a.skip-link")).toHaveAttribute("href", "#contenido");
    const body = (await page.locator("body").innerText()).toLowerCase();
    for (const banned of [
      "madison, wi",
      "lorem ipsum",
      "avrax",
      "themesflat",
      "picture of the author",
    ]) {
      expect(body).not.toContain(banned);
    }
  });
}

test("home incluye JSON-LD de WebSite y WebApplication", async ({ page }) => {
  await open(page, "/");
  const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(jsonLd).toBeTruthy();
  const data = JSON.parse(jsonLd ?? "{}") as { "@graph": Array<Record<string, unknown>> };
  expect(data["@graph"].map((item) => item["@type"])).toEqual(["WebSite", "WebApplication"]);
  expect(data["@graph"][0]?.inLanguage).toBe("es-CO");
});

test("404 de marca con navegación de regreso", async ({ page }) => {
  const response = await page.goto("/no-existe", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(404);
  await expect(page).toHaveTitle("Página no encontrada · Ionic UI Lab");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Esta pantalla no existe.");
  await page.getByRole("link", { name: /Volver al inicio/i }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("h1")).toHaveText(/Interfaz táctil/);
});

test("rutas de metadata, assets y cabeceras de seguridad", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const sitemapBody = await sitemap.text();
  for (const path of ["", "/componentes", "/recetas", "/laboratorio", "/como-funciona"]) {
    expect(sitemapBody).toContain(`https://with-ionic-typescript.vercel.app${path}<`);
  }
  expect((sitemapBody.match(/<loc>/g) ?? []).length).toBe(5);

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(
    "Sitemap: https://with-ionic-typescript.vercel.app/sitemap.xml",
  );

  const manifest = await request.get("/manifest.webmanifest");
  expect(manifest.status()).toBe(200);
  const manifestJson = (await manifest.json()) as { name: string; icons: unknown[] };
  expect(manifestJson.name).toBe("Ionic UI Lab");
  expect(manifestJson.icons.length).toBeGreaterThanOrEqual(2);

  const og = await request.get("/og-image.png");
  expect(og.status()).toBe(200);
  expect(og.headers()["content-type"]).toContain("image/png");
  expect((await request.get("/icon.svg")).status()).toBe(200);
  expect((await request.get("/apple-icon.png")).status()).toBe(200);
  expect((await request.get("/favicon.ico")).status()).toBe(200);

  const home = await request.get("/");
  expect(home.status()).toBe(200);
  const headers = home.headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["x-frame-options"]).toBe("SAMEORIGIN");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["x-powered-by"]).toBeUndefined();
});

test("cabecera: navegación activa y skip link", async ({ page }) => {
  await open(page, "/componentes");
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await expect(nav.getByRole("link", { name: "Componentes" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(nav.getByRole("link", { name: "Inicio" })).not.toHaveAttribute(
    "aria-current",
    "page",
  );
  const skip = page.locator("a.skip-link");
  await expect(skip).toHaveAttribute("href", "#contenido");
  await skip.focus();
  await expect(skip).toBeFocused();
  // En escritorio la navegación es visible y el botón hamburguesa no aparece.
  await expect(page.getByRole("navigation", { name: "Navegación principal" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Abrir menú de navegación" })).toBeHidden();
});

test("menú móvil con dialog: abrir, Escape, navegar y cerrar", async ({ page }) => {
  await open(page, "/", { viewport: { width: 390, height: 844 } });
  const openButton = page.getByRole("button", { name: "Abrir menú de navegación" });
  await expect(openButton).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Navegación principal" })).toBeHidden();
  await openButton.click();
  const dialog = page.locator("#mobile-navigation");
  await expect(dialog).toHaveAttribute("open", "");
  await expect(openButton).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(dialog).not.toHaveAttribute("open");
  await expect(openButton).toHaveAttribute("aria-expanded", "false");

  await openButton.click();
  await dialog.getByRole("link", { name: /Recetas/ }).click();
  await expect(page).toHaveURL(/\/recetas$/);
  await expect(dialog).not.toHaveAttribute("open");
});

test("tema claro/oscuro con persistencia en localStorage", async ({ page }) => {
  await open(page, "/");
  const html = page.locator("html");
  const sun = page.locator(".theme-toggle-icon--sun");
  const moon = page.locator(".theme-toggle-icon--moon");
  await expect(html).toHaveAttribute("data-theme", "light");
  await expect(sun).toBeVisible();
  await expect(moon).toBeHidden();
  await page.locator(".theme-toggle").click();
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(sun).toBeHidden();
  await expect(moon).toBeVisible();
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("ionic-lab-theme")))
    .toBe("dark");
  await page.reload({ waitUntil: "networkidle" });
  await expect(html).toHaveAttribute("data-theme", "dark");
  await expect(sun).toBeHidden();
  await expect(moon).toBeVisible();
  await page.locator(".theme-toggle").click();
  await expect(html).toHaveAttribute("data-theme", "light");
  await expect(sun).toBeVisible();
  await expect(moon).toBeHidden();
});

test("home: demo viva con segmento y toast", async ({ page }) => {
  await open(page, "/");
  await expect(page.getByRole("heading", { name: "Tu maleta, lista." })).toBeVisible();
  const frame = page.locator(".hero-visual .device-frame");
  await frame.locator("ion-segment-button").nth(1).click();
  await expect(frame.getByRole("heading", { name: "Dos paradas, poco ruido." })).toBeVisible();
  await frame.getByRole("button", { name: "Guardar ruta" }).click();
  await expect.poll(() => toastText(page)).toContain("Ruta guardada en la demo");
  await frame.locator("ion-segment-button").nth(2).click();
  await expect(frame.getByRole("heading", { name: "Ajusta la demo." })).toBeVisible();
});

test("home: estilos Ionic inicializados, scroll de documento y sin overflow", async ({ page }) => {
  await open(page, "/");
  const info = await page.evaluate(() => {
    const button = document.querySelector("ion-button");
    return {
      htmlClass: document.documentElement.className,
      buttonRules: button?.shadowRoot?.adoptedStyleSheets?.[0]?.cssRules?.length ?? 0,
      scrollHeight: document.documentElement.scrollHeight,
      viewport: window.innerHeight,
      bodyPosition: getComputedStyle(document.body).position,
      overflowX: document.documentElement.scrollWidth <= window.innerWidth,
    };
  });
  expect(info.htmlClass).toContain("ion-ce");
  expect(info.htmlClass).toContain("md");
  expect(info.buttonRules).toBeGreaterThan(20);
  expect(info.scrollHeight).toBeGreaterThan(info.viewport * 2);
  expect(info.bodyPosition).toBe("static");
  expect(info.overflowX).toBe(true);
});

test("componentes: filtros por grupo con contador accesible", async ({ page }) => {
  await open(page, "/componentes");
  await expect(page.locator("[data-group]")).toHaveCount(4);
  await expect(page.locator(".filter-result")).toContainText(
    "4 de 4 grupos · 27 de 27 componentes",
  );
  await page.getByRole("button", { name: /^Controles/ }).click();
  await expect(page.locator("[data-group]")).toHaveCount(1);
  await expect(page.locator('[data-group="controles"]')).toBeVisible();
  await expect(page.locator(".filter-result")).toContainText(
    "1 de 4 grupos · 10 de 27 componentes",
  );
  await page.getByRole("button", { name: /^Superposiciones/ }).click();
  await expect(page.locator(".filter-result")).toContainText("6 de 27 componentes");
  await page.getByRole("button", { name: /^Todos/ }).click();
  await expect(page.locator("[data-group]")).toHaveCount(4);
});

test("componentes: botones y campos controlados", async ({ page }) => {
  await open(page, "/componentes");
  const buttons = demoCard(page, "Botones");
  await buttons.getByRole("button", { name: "Sólido", exact: true }).click();
  await buttons.getByRole("button", { name: "Outline", exact: true }).click();
  await expect(buttons.getByTestId("button-clicks")).toHaveText("2 clics");

  const fields = demoCard(page, "Campos de texto");
  await fields.locator("ion-input input").fill("Andrés");
  await fields.locator("ion-textarea textarea").fill("Cargar cámara");
  await expect(fields.locator(".demo-value")).toHaveText("6 / 40 · 13 caracteres");
});

test("componentes: buscador filtra y muestra estado vacío", async ({ page }) => {
  await open(page, "/componentes");
  const card = demoCard(page, "Buscador");
  const search = card.locator("ion-searchbar input");
  await search.fill("playa");
  await expect(card.locator("li")).toHaveCount(1);
  await expect(card.locator("li")).toContainText("Parque Tayrona");
  await search.fill("zzz");
  await expect(card.locator(".demo-empty")).toContainText("Sin resultados");
  await search.fill("");
  await expect(card.locator("li")).toHaveCount(3);
});

test("componentes: toggles, checkbox y radio", async ({ page }) => {
  await open(page, "/componentes");
  const card = demoCard(page, "Interruptores, casillas y radio");
  const caption = card.locator(".demo-value");
  await card.locator("ion-toggle").click();
  await expect(caption).toContainText("avisos off");
  await card.locator("ion-checkbox").click();
  await expect(caption).toContainText("términos ok");
  await card.locator("ion-radio").nth(1).click();
  await expect(caption).toContainText("anual");
});

test("componentes: rango, selector y chips", async ({ page }) => {
  await open(page, "/componentes");
  const rangeCard = demoCard(page, "Rango y selector");
  await expect(rangeCard.locator("ion-range")).toBeVisible();
  await expect(rangeCard.locator("ion-select")).toBeVisible();
  await rangeCard.locator("ion-range").evaluate((element) => {
    const range = element as HTMLElement & { value: number };
    range.value = 80;
    range.dispatchEvent(new CustomEvent("ionInput", { detail: { value: 80 }, bubbles: true }));
  });
  await expect(rangeCard.locator(".demo-value")).toContainText("volumen 80");

  const chipsCard = demoCard(page, "Chips");
  await chipsCard.getByRole("button", { name: "Playa" }).click();
  await expect(chipsCard.locator(".demo-value")).toHaveText("Playa");
  await chipsCard.getByRole("button", { name: "Playa" }).press("Enter");
  await expect(chipsCard.locator(".demo-value")).toHaveText("Playa");
});

test("componentes: progreso y carga", async ({ page }) => {
  await open(page, "/componentes");
  const card = demoCard(page, "Progreso y carga");
  await card.getByRole("button", { name: "Avanzar 20%" }).click();
  await expect
    .poll(() =>
      card
        .locator("ion-progress-bar")
        .evaluate((el) => Number((el as HTMLElement & { value: number }).value)),
    )
    .toBeCloseTo(0.6, 2);
  await card.getByRole("button", { name: "Reiniciar" }).click();
  await expect
    .poll(() =>
      card
        .locator("ion-progress-bar")
        .evaluate((el) => Number((el as HTMLElement & { value: number }).value)),
    )
    .toBeCloseTo(0.4, 2);
  await expect(card.locator("ion-spinner")).toBeVisible();
});

test("componentes: estructura, acordeón y esqueletos", async ({ page }) => {
  await open(page, "/componentes");
  await expect(demoCard(page, "Tarjetas").locator("ion-card")).toBeVisible();
  await expect(demoCard(page, "Listas e items").locator("ion-item")).toHaveCount(3);
  await expect(
    demoCard(page, "Avatares, insignias y miniaturas").locator("ion-avatar"),
  ).toBeVisible();
  await expect(demoCard(page, "Cuadrícula responsive").locator("ion-col")).toHaveCount(4);

  const accordion = demoCard(page, "Acordeón");
  await expect(accordion.locator(".demo-value")).toHaveText("empaque");
  await accordion.getByText("¿Funciona sin conexión?").click();
  await expect(accordion.locator(".demo-value")).toHaveText("offline");

  const skeleton = demoCard(page, "Esqueletos de carga");
  await skeleton.getByRole("button", { name: "Simular carga" }).click();
  await expect(skeleton.locator(".demo-value")).toHaveText("skeleton activo");
  await expect(skeleton.locator("ion-skeleton-text")).toHaveCount(4);
  await skeleton.getByRole("button", { name: "Mostrar contenido" }).click();
  await expect(skeleton.locator(".demo-value")).toHaveText("contenido listo");
});

test("componentes: toast y alerta", async ({ page }) => {
  await open(page, "/componentes");
  await page.getByRole("button", { name: /^Superposiciones/ }).click();
  await page.getByRole("button", { name: "Mostrar toast" }).click();
  await expect.poll(() => toastText(page)).toContain("Toast de ejemplo listo");

  await page.getByRole("button", { name: "Abrir alerta" }).click();
  const alert = page.locator("ion-alert");
  await expect(alert).toHaveCount(1);
  await alert
    .locator("button")
    .filter({ hasText: /Confirmar/i })
    .click();
  await expect(demoCard(page, "Alerta").locator(".demo-value")).toHaveText("Alerta confirmada");
});

test("componentes: action sheet", async ({ page }) => {
  await open(page, "/componentes");
  await page.getByRole("button", { name: /^Superposiciones/ }).click();
  await page.getByRole("button", { name: "Abrir acciones" }).click();
  const sheet = page.locator("ion-action-sheet");
  await expect(sheet).toHaveCount(1);
  await sheet
    .locator("button")
    .filter({ hasText: /Guardar/i })
    .click();
  await expect(demoCard(page, "Action Sheet").locator(".demo-value")).toHaveText(
    "Action Sheet: guardar",
  );
});

test("componentes: modal controlado", async ({ page }) => {
  await open(page, "/componentes");
  await page.getByRole("button", { name: /^Superposiciones/ }).click();
  const card = demoCard(page, "Modal");
  await card.getByRole("button", { name: "Abrir modal" }).click();
  await expect(card.locator(".demo-value")).toHaveText("abierto");
  await expect(page.locator("ion-modal")).toHaveCount(1);
  await page.getByRole("button", { name: "Cerrar modal" }).click();
  await expect(card.locator(".demo-value")).toHaveText("cerrado");
});

test("componentes: popover y loading", async ({ page }) => {
  await open(page, "/componentes");
  await page.getByRole("button", { name: /^Superposiciones/ }).click();
  await page.getByRole("button", { name: "Abrir popover" }).click();
  await expect(page.locator("ion-popover")).toHaveCount(1);
  await expect(page.locator("ion-popover .popover-content")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("ion-popover .popover-content")).toBeHidden();
  await page.waitForTimeout(400);
  await page.getByRole("button", { name: "Simular carga" }).click();
  await expect(page.locator("ion-loading")).toHaveCount(1);
  await expect(page.locator("ion-loading")).toHaveCount(0, { timeout: 6000 });
  await expect(page.locator("main")).toBeVisible();
});

test("componentes: navegación con segmento, pestañas, migas y enlaces", async ({ page }) => {
  await open(page, "/componentes");
  await page.getByRole("button", { name: /^Navegación/ }).click();
  const segment = demoCard(page, "Segmento");
  await segment.locator("ion-segment-button").nth(1).click();
  await expect(segment.locator(".mini-tab-screen strong")).toHaveText("Actividad reciente");

  const tabs = demoCard(page, "Barra de pestañas");
  await tabs.locator("ion-tab-button").nth(2).click();
  await expect(tabs.locator(".mini-tab-screen strong")).toHaveText("Perfil");

  const crumbs = demoCard(page, "Migas de pan");
  await expect(crumbs.locator("ion-breadcrumbs")).toBeVisible();
  const links = demoCard(page, "Enlaces Next");
  await links.getByRole("link", { name: /Abrir laboratorio/i }).click();
  await expect(page).toHaveURL(/\/laboratorio$/);
});

test("recetas: pestañas, cambio de receta y código plegable", async ({ page }) => {
  await open(page, "/recetas");
  await expect(page.getByRole("tab")).toHaveCount(3);
  await page.getByRole("tab", { name: /03 Ajustes/i }).click();
  await expect(page.getByRole("heading", { name: /Panel de ajustes/i })).toBeVisible();
  await page.getByRole("tab", { name: /02 Explorar/i }).click();
  await expect(page.getByRole("heading", { name: /Explorador con buscador/i })).toBeVisible();
  await page.getByRole("tab", { name: /01 Equipaje/i }).click();
  const toggle = page.getByRole("button", { name: "Ver código" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(page.locator(".recipe-copy pre")).toContainText("PackingList");
});

test("receta equipaje: añadir, marcar, eliminar, deshacer y restablecer", async ({ page }) => {
  await open(page, "/recetas");
  const frame = page.locator(".recipe-frame-wrap .device-frame");
  await expect(frame.locator("ion-item-sliding")).toHaveCount(7);
  await expect(frame.locator(".home-progress-row span").first()).toHaveText("3 de 7 empacados");

  await frame.locator("ion-input input").fill("Sombrero de sol");
  await frame.getByRole("button", { name: "Añadir a la lista" }).click();
  await expect(frame.locator("ion-item-sliding")).toHaveCount(8);
  await expect(frame.locator(".home-progress-row span").first()).toHaveText("3 de 8 empacados");

  await frame.locator("ion-item-sliding").nth(2).locator("ion-checkbox").click();
  await expect(frame.locator(".home-progress-row span").first()).toHaveText("4 de 8 empacados");

  await page.getByRole("button", { name: "Eliminar Sombrero de sol" }).click();
  await expect(frame.locator("ion-item-sliding")).toHaveCount(7);
  await expect.poll(() => toastText(page)).toContain("Eliminado: Sombrero de sol");
  await page
    .locator("ion-toast button")
    .filter({ hasText: /Deshacer/i })
    .click();
  await expect(frame.locator("ion-item-sliding")).toHaveCount(8);

  await frame.getByRole("button", { name: "Restablecer" }).click();
  await expect(frame.locator("ion-item-sliding")).toHaveCount(7);
  await expect(frame.locator(".home-progress-row span").first()).toHaveText("3 de 7 empacados");
});

test("receta explorar: búsqueda, filtros, estado vacío y modal", async ({ page }) => {
  await open(page, "/recetas");
  await page.getByRole("tab", { name: /02 Explorar/i }).click();
  const frame = page.locator(".recipe-frame-wrap .device-frame");
  await expect(frame.locator("ion-card")).toHaveCount(6);
  await frame.locator("ion-segment-button").nth(2).click();
  await expect(frame.locator("ion-card")).toHaveCount(2);
  await expect(frame.locator(".mini-muted").first()).toHaveText("2 destinos");
  await frame.locator("ion-searchbar input").fill("zzz");
  await expect(frame.locator("ion-card")).toHaveCount(0);
  await expect(frame.getByText("Sin resultados")).toBeVisible();
  await frame.getByRole("button", { name: "Limpiar filtros" }).last().click();
  await expect(frame.locator("ion-card")).toHaveCount(6);
  await frame.locator("ion-card").first().click();
  await expect(page.locator("ion-modal")).toHaveCount(1);
  await page.getByRole("button", { name: "Cerrar detalle" }).click();
  await expect
    .poll(() =>
      page
        .locator("ion-modal")
        .evaluateAll((els) => els.every((el) => el.classList.contains("overlay-hidden"))),
    )
    .toBe(true);
});

test("receta ajustes: guardar, confirmar y restablecer", async ({ page }) => {
  await open(page, "/recetas");
  await page.getByRole("tab", { name: /03 Ajustes/i }).click();
  const frame = page.locator(".recipe-frame-wrap .device-frame");
  await frame.locator("ion-toggle").first().click();
  await expect(frame.locator(".settings-preview p").nth(1)).toHaveText("Notificaciones pausadas");
  await frame.getByRole("button", { name: "Guardar ajustes" }).click();
  const saveAlert = page.locator("ion-alert");
  await expect(saveAlert).toHaveCount(1);
  const saveButton = saveAlert.locator("button").filter({ hasText: /Guardar/i });
  await expect(saveButton).toBeVisible();
  await saveButton.click();
  await expect(saveAlert).toHaveCount(0);
  await expect.poll(() => toastText(page)).toContain("Ajustes guardados en la demo");

  await frame.getByRole("button", { name: "Restablecer" }).click();
  const resetAlert = page.locator("ion-alert");
  await expect(resetAlert).toHaveCount(1);
  const resetButton = resetAlert.locator("button").filter({ hasText: /Restablecer/i });
  await expect(resetButton).toBeVisible();
  await resetButton.click();
  await expect(resetAlert).toHaveCount(0);
  await expect.poll(() => toastText(page)).toContain("Ajustes restablecidos");
  await expect(frame.locator(".settings-preview p").nth(1)).toHaveText("Notificaciones activas");
});

test("laboratorio: paleta, radio, densidad, vista previa y CSS generado", async ({ page }) => {
  await open(page, "/laboratorio");
  const code = page.locator(".lab-panel").filter({ hasText: "CSS generado" }).locator("pre");
  await expect(code).toContainText("--ion-color-primary: #2447D8;");
  await expect(code).toContainText("--lab-radius: 18px;");
  await expect(page.locator(".preview-palette-banner")).toContainText("Cobalto");

  await page.getByRole("button", { name: /Mandarina/ }).click();
  await expect(page.getByRole("button", { name: /Mandarina/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(code).toContainText("--ion-color-primary: #C4440F;");
  await expect(page.locator(".preview-palette-banner")).toContainText("Mandarina");

  await setRangeValue(page, "#lab-radius", 12);
  await expect(code).toContainText("--lab-radius: 12px;");
  await expect(page.locator(".lab-panel").filter({ hasText: "CSS generado" })).toContainText(
    "radio 12px",
  );

  await page.getByRole("button", { name: "Compacta" }).click();
  await expect(code).toContainText("densidad compacta");
  await expect(code).toContainText("--lab-density: 0.82;");

  await page.getByRole("button", { name: "Oscuro", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".preview-palette-banner")).toContainText("#FF9A6B");
});

test("laboratorio: copiar CSS, persistencia y restablecer", async ({ page }) => {
  await open(page, "/laboratorio");
  await page.getByRole("button", { name: /Menta/ }).click();
  await setRangeValue(page, "#lab-radius", 10);
  await page.getByRole("button", { name: "Compacta" }).click();
  const copyButton = page
    .locator(".lab-panel")
    .filter({ hasText: "CSS generado" })
    .locator(".copy-button");
  await copyButton.click();
  await expect(copyButton).toContainText("Copiado");

  const stored = await page.evaluate(() => localStorage.getItem("ionic-lab-settings"));
  expect(JSON.parse(stored ?? "{}")).toEqual({ palette: "menta", radius: 10, density: "compacta" });

  await page.reload({ waitUntil: "networkidle" });
  await page.locator(".lab-panel").first().waitFor({ state: "visible" });
  await expect(page.getByRole("button", { name: /Menta/ })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#lab-radius")).toHaveValue("10");
  await expect(page.getByRole("button", { name: "Compacta" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  await page.getByRole("button", { name: "Restablecer laboratorio" }).click();
  await expect(page.getByRole("button", { name: /Cobalto/ })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator("#lab-radius")).toHaveValue("18");
  await expect(page.getByRole("button", { name: "Cómoda" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("laboratorio: apariencia sistema y claro", async ({ page }) => {
  await open(page, "/laboratorio");
  await page.getByRole("button", { name: "Oscuro", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Claro", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Sistema", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("cómo funciona: secciones, snippets, copiar y gotchas", async ({ page }) => {
  await open(page, "/como-funciona");
  await expect(page.locator(".guide-section")).toHaveCount(7);
  await expect(page.locator(".guide-snippets .code-panel")).toHaveCount(7);
  await expect(page.locator("#gotchas")).toContainText("islas cliente");
  await expect(page.locator("#gotchas")).toContainText("Stencil");
  const toc = page.getByRole("navigation", { name: "Contenido de la guía" });
  await expect(toc.getByRole("link", { name: /Gotchas/ })).toHaveAttribute("href", "#gotchas");
  const copy = page
    .locator(".code-panel")
    .filter({ hasText: "next.config.ts" })
    .locator(".copy-button");
  await copy.click();
  await expect(copy).toContainText("Copiado");
});

test("sin overflow horizontal en móvil (360 y 390) en las cinco rutas", async ({ page }) => {
  for (const width of [360, 390]) {
    for (const path of ROUTES) {
      await open(page, path, { viewport: { width, height: 800 } });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `${path} @ ${width}px`).toBeLessThanOrEqual(1);
    }
  }
});

test("sin overflow horizontal en tablet y escritorio (768 y 1440)", async ({ page }) => {
  for (const width of [768, 1440]) {
    for (const path of ["/", "/componentes", "/recetas", "/laboratorio"] as const) {
      await open(page, path, { viewport: { width, height: 900 } });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `${path} @ ${width}px`).toBeLessThanOrEqual(1);
    }
  }
});

test("cero peticiones externas y recursos locales", async ({ page, baseURL }) => {
  const external: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (!url.startsWith(baseURL ?? "http://127.0.0.1:3105") && !url.startsWith("data:")) {
      external.push(url);
    }
  });
  await open(page, "/");
  await expect(page.locator(".device-screen ion-segment")).toBeVisible();
  const cardRules = await page
    .locator(".hero-visual .device-frame ion-segment-button")
    .nth(1)
    .click()
    .then(() =>
      page
        .locator("ion-card")
        .first()
        .evaluate((el) => el.shadowRoot?.adoptedStyleSheets?.[0]?.cssRules?.length ?? 0),
    );
  expect(cardRules).toBeGreaterThan(3);
  expect(external).toEqual([]);
  const images = await page.locator("img").evaluateAll((elements) =>
    elements.map((element) => ({
      src: element.getAttribute("src"),
      loaded:
        (element as HTMLImageElement).complete && (element as HTMLImageElement).naturalWidth > 0,
    })),
  );
  for (const image of images) expect(image.loaded, image.src ?? "img").toBe(true);
});

test("presupuesto móvil de la home ≤ 650 KB", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "El presupuesto se mide solo en Chromium");
  await open(page, "/", { viewport: { width: 390, height: 844 } });
  await page.waitForTimeout(900);
  const metrics = await page.evaluate(() => {
    const resources = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const external = resources
      .map((resource) => resource.name)
      .filter((url) => !url.startsWith(window.location.origin) && !url.startsWith("data:"));
    const totalBytes =
      (navigation?.transferSize ?? 0) +
      resources.reduce((total, resource) => total + resource.transferSize, 0);
    return {
      totalKB: Math.round(totalBytes / 1024),
      requests: resources.length + 1,
      external,
    };
  });
  console.log(
    `Presupuesto home móvil: ${metrics.totalKB} KB (${metrics.requests} peticiones, ${metrics.external.length} externas)`,
  );
  expect(metrics.external).toEqual([]);
  expect(metrics.totalKB).toBeLessThanOrEqual(650);
});

const AXE_ROUTES = [
  "/",
  "/componentes",
  "/recetas",
  "/laboratorio",
  "/como-funciona",
  "/no-existe",
];

for (const theme of ["light", "dark"] as const) {
  for (const path of AXE_ROUTES) {
    test(`axe sin violaciones en ${path} (${theme})`, async ({ page }) => {
      await open(page, path, { theme });
      await expectNoAxe(page);
    });
  }
}

test("axe sin violaciones con el modal abierto", async ({ page }) => {
  await open(page, "/componentes");
  await page.getByRole("button", { name: /^Superposiciones/ }).click();
  await demoCard(page, "Modal").getByRole("button", { name: "Abrir modal" }).click();
  await expect(demoCard(page, "Modal").locator(".demo-value")).toHaveText("abierto");
  await page.waitForTimeout(700);
  await expectNoAxe(page);
});
