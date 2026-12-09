import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import FinancePreviewPage from "../../app/financeiro/page";
import { FinanceOverview } from "../../components/finance/finance-overview";
import { getFinancePreviewModel } from "./finance-overview-model";

describe("FIN-002B — finance preview presentation", () => {
  it("renders all indicators as unavailable instead of inventing balances", () => {
    const model = getFinancePreviewModel();
    const html = renderToStaticMarkup(<FinanceOverview model={model} />);

    expect(model.dataState).toBe("unconnected");
    expect(model.indicators).toHaveLength(5);
    expect(html).toContain("Nenhuma fonte financeira conectada");
    expect(html).toContain("Sem dados");
    expect(html).toContain("Fluxo de caixa");
    expect(html).not.toContain("R$ 0,00");
    expect(html).not.toContain("0%");
    expect(html).not.toContain("<canvas");
    expect(html).not.toContain("<form");
    expect(html).not.toContain("<button");
  });

  it("describes operations as managerial labels without assuming legal ownership", () => {
    const html = renderToStaticMarkup(<FinanceOverview model={getFinancePreviewModel()} />);

    expect(html).toContain("Veltryx");
    expect(html).toContain("Açaí Caiçara");
    expect(html).toContain("Projetos autorizados");
    expect(html).toContain("Entidade jurídica não configurada");
    expect(html).not.toContain("RETAS");
    expect(html).not.toContain("CNPJ:");
    expect(html).toContain("não significa holding constituída");
  });

  it("renders a single descriptive h1 within the existing Admin shell", async () => {
    const html = renderToStaticMarkup(await FinancePreviewPage());

    expect(html).toContain("Veltryx Financeiro");
    expect(html).toContain("Prévia de interface");
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain("Gestão interna");
  });

  it("contains no financial fetch, mutations, storage or secrets", () => {
    const files = [
      "../../app/financeiro/page.tsx",
      "../../components/finance/finance-overview.tsx",
      "./finance-overview-model.ts"
    ];
    const sources = files.map((path) => readFileSync(new URL(path, import.meta.url), "utf8")).join("\n");

    expect(sources).not.toMatch(/\b(fetch|POST|PATCH|PUT|DELETE|serverAction|localStorage|sessionStorage|cookies)\b/);
    expect(sources).not.toMatch(/(DATABASE_URL|prisma|postgresql|bankToken|accessToken|tenantId)/i);
    expect(sources).not.toMatch(/(R\$\s*0[,.]00|[0-9]+%)/);
  });

  it("keeps roadmap items non-interactive and avoids links to missing routes", () => {
    const html = renderToStaticMarkup(<FinanceOverview model={getFinancePreviewModel()} />);

    expect(html).toContain("Registrar lançamentos");
    expect(html).toContain("Importar vendas offline");
    expect(html).toContain("Consolidar resultados");
    expect(html).not.toContain("<a ");
    expect(html).not.toContain("<button");
  });
});
