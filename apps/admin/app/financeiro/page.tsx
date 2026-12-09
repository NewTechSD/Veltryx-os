import { AppShell } from "../../components/app-shell";
import { FinanceOverview } from "../../components/finance/finance-overview";
import { getFinancePreviewModel } from "../../lib/finance/finance-overview-model";
import { getKernelStatusViewModel } from "../../lib/kernel-status";

export const dynamic = "force-dynamic";

export default async function FinancePreviewPage() {
  const status = await getKernelStatusViewModel();

  return (
    <AppShell
      currentPath="/financeiro"
      pageTitle="Veltryx Financeiro"
      sectionLabel="Gestão interna · prévia"
      statusLabel={status.statusLabel}
      generatedAt={status.generatedAt}
    >
      <FinanceOverview model={getFinancePreviewModel()} />
    </AppShell>
  );
}
