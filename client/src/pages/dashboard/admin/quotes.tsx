import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Loader2, Search, Mail, Phone, Paperclip, Inbox } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { QUOTE_STATUSES, quoteProductLabel, type QuoteStatus } from "@shared/quotes";

interface QuoteRequestRow {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string | null;
  product: string;
  quantityBand: string;
  staffCount: number | null;
  message: string | null;
  logoUrl: string | null;
  source: string | null;
  status: QuoteStatus;
  createdAt: string;
}

const STATUS_LABEL: Record<QuoteStatus, string> = { new: "New", contacted: "Contacted", won: "Won", lost: "Lost" };
const STATUS_COLOR: Record<QuoteStatus, string> = { new: "#3b82f6", contacted: "#f59e0b", won: "#10b981", lost: "#6b7280" };

export default function AdminQuotesPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data: quotes = [], isLoading, isError } = useQuery<QuoteRequestRow[]>({ queryKey: ["/api/admin/quote-requests"] });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: number; status: QuoteStatus }) =>
      apiRequest("PATCH", `/api/admin/quote-requests/${id}`, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/admin/quote-requests"] }),
    onError: () => toast({ title: "Couldn't update status", variant: "destructive" }),
  });

  const term = search.trim().toLowerCase();
  const filtered = quotes.filter((q) =>
    (statusFilter === "all" || q.status === statusFilter) &&
    (!term || [q.name, q.company, q.email, quoteProductLabel(q.product)].some((v) => v.toLowerCase().includes(term))),
  );
  const counts = Object.fromEntries(QUOTE_STATUSES.map((s) => [s, quotes.filter((q) => q.status === s).length])) as Record<QuoteStatus, number>;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Quote requests</h1>
        <p className="text-muted-foreground text-sm mt-1">Business enquiries for team cards and NFC products. Showing the latest 500.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {QUOTE_STATUSES.map((s) => (
          <div key={s} className="rounded-xl p-4 border bg-card" data-testid={`stat-quotes-${s}`}>
            <div className="text-xs font-medium text-muted-foreground mb-2">{STATUS_LABEL[s]}</div>
            <p className="text-2xl font-bold">{counts[s]}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input placeholder="Search by name, company, email or product" aria-label="Search quote requests" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" data-testid="input-search-quotes" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48" aria-label="Filter by status" data-testid="select-quote-status-filter"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {QUOTE_STATUSES.map((s) => <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
      ) : isError ? (
        <p className="text-sm text-destructive">Couldn't load quote requests. Refresh to try again.</p>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border bg-card py-16 text-center text-muted-foreground">
          <Inbox className="mx-auto mb-3 h-8 w-8" aria-hidden="true" />
          <p className="text-sm">{quotes.length === 0 ? "No quote requests yet." : "No requests match your filters."}</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((q) => (
            <li key={q.id} className="rounded-xl border bg-card p-5" data-testid={`quote-row-${q.id}`}>
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{q.company}</span>
                    <span className="text-muted-foreground text-sm">· {q.name}</span>
                    <span className="text-xs rounded-full px-2 py-0.5 border" style={{ color: STATUS_COLOR[q.status], borderColor: STATUS_COLOR[q.status] }}>{STATUS_LABEL[q.status]}</span>
                  </div>
                  <p className="text-sm">
                    <span className="font-medium">{quoteProductLabel(q.product)}</span>
                    <span className="text-muted-foreground"> · {q.quantityBand}{q.staffCount ? ` · ${q.staffCount} staff` : ""}</span>
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <a href={`mailto:${q.email}`} className="inline-flex items-center gap-1 hover:text-foreground"><Mail size={13} aria-hidden="true" />{q.email}</a>
                    {q.phone && <a href={`tel:${q.phone}`} className="inline-flex items-center gap-1 hover:text-foreground"><Phone size={13} aria-hidden="true" />{q.phone}</a>}
                    {q.logoUrl && <a href={q.logoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-foreground"><Paperclip size={13} aria-hidden="true" />Logo</a>}
                  </div>
                  {q.message && <p className="text-sm text-muted-foreground whitespace-pre-wrap pt-2 max-w-3xl">{q.message}</p>}
                </div>
                <div className="flex md:flex-col items-center md:items-end gap-3 shrink-0">
                  <Select value={q.status} onValueChange={(status) => updateStatus.mutate({ id: q.id, status: status as QuoteStatus })}>
                    <SelectTrigger className="w-36" aria-label={`Status for ${q.company}`} data-testid={`select-quote-status-${q.id}`}><SelectValue /></SelectTrigger>
                    <SelectContent>{QUOTE_STATUSES.map((s) => <SelectItem key={s} value={s}>{STATUS_LABEL[s]}</SelectItem>)}</SelectContent>
                  </Select>
                  <span className="text-xs text-muted-foreground">{new Date(q.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}{q.source ? ` · ${q.source}` : ""}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
