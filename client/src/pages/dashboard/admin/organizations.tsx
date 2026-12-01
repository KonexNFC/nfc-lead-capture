import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Building2, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient, errorMessage } from "@/lib/queryClient";

interface AdminOrg {
  id: number;
  name: string;
  slug: string;
  planType: string;
  ownerEmail: string | null;
  memberCount: number;
  cardCount: number;
  pendingInviteCount: number;
  createdAt: string | null;
}

export default function AdminOrganizations() {
  const { toast } = useToast();
  const [target, setTarget] = useState<AdminOrg | null>(null);
  const [confirmName, setConfirmName] = useState("");

  const { data: orgs, isLoading } = useQuery<AdminOrg[]>({
    queryKey: ["/api/admin/organizations"],
  });

  const nameCounts = new Map<string, number>();
  orgs?.forEach((o) => nameCounts.set(o.name.trim().toLowerCase(), (nameCounts.get(o.name.trim().toLowerCase()) ?? 0) + 1));

  const deleteOrg = useMutation({
    mutationFn: async ({ id, confirmName }: { id: number; confirmName: string }) => {
      await apiRequest("DELETE", `/api/admin/organizations/${id}`, { confirmName });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/organizations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/organizations"] });
      toast({ title: "Organisation deleted", description: `${target?.name} has been removed.` });
      closeDialog();
    },
    onError: (err) => {
      toast({ title: "Could not delete", description: errorMessage(err), variant: "destructive" });
    },
  });

  const closeDialog = () => {
    setTarget(null);
    setConfirmName("");
  };

  const nameMatches = !!target && confirmName.trim() === target.name.trim();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-display font-bold" data-testid="text-admin-orgs-title">Organisations</h1>
        <p className="text-muted-foreground mt-1">Every KONEX TEAMS organisation on the platform. Remove duplicates or organisations that are no longer needed.</p>
      </div>

      {isLoading ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">Loading organisations...</CardContent>
        </Card>
      ) : !orgs || orgs.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Building2 className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
            <p className="text-muted-foreground">No organisations yet.</p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="p-4 font-medium">Organisation</th>
                  <th className="p-4 font-medium">Owner</th>
                  <th className="p-4 font-medium text-right">Members</th>
                  <th className="p-4 font-medium text-right">Cards</th>
                  <th className="p-4 font-medium text-right">Pending invites</th>
                  <th className="p-4 font-medium">Created</th>
                  <th className="p-4" />
                </tr>
              </thead>
              <tbody>
                {orgs.map((o) => {
                  const isDuplicate = (nameCounts.get(o.name.trim().toLowerCase()) ?? 0) > 1;
                  return (
                    <tr key={o.id} className="border-b last:border-0" data-testid={`row-org-${o.id}`}>
                      <td className="p-4">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold" data-testid={`text-org-name-${o.id}`}>{o.name}</span>
                          <Badge variant="secondary" className="text-xs">{o.planType}</Badge>
                          {isDuplicate && (
                            <Badge className="text-xs bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Duplicate name</Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">#{o.id} · {o.slug}</div>
                      </td>
                      <td className="p-4 text-muted-foreground">{o.ownerEmail ?? "—"}</td>
                      <td className="p-4 text-right">{o.memberCount}</td>
                      <td className="p-4 text-right">{o.cardCount}</td>
                      <td className="p-4 text-right">{o.pendingInviteCount}</td>
                      <td className="p-4 text-muted-foreground whitespace-nowrap">
                        {o.createdAt ? new Date(o.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—"}
                      </td>
                      <td className="p-4 text-right">
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => setTarget(o)}
                          data-testid={`button-delete-org-${o.id}`}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Delete
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <AlertDialog open={!!target} onOpenChange={(open) => { if (!open) closeDialog(); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {target?.name}?</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="space-y-2">
                <p>
                  This permanently removes the organisation (#{target?.id}, {target?.slug}), its{" "}
                  {target?.memberCount} member{target?.memberCount === 1 ? "" : "s"},{" "}
                  {target?.pendingInviteCount} pending invitation{target?.pendingInviteCount === 1 ? "" : "s"} and{" "}
                  {target?.cardCount} card link{target?.cardCount === 1 ? "" : "s"}.
                </p>
                <p>User accounts, profiles and the physical cards are kept. Cards stay pointed at the person they were assigned to.</p>
                <p>Type <span className="font-semibold text-foreground">{target?.name}</span> to confirm.</p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <Input
            value={confirmName}
            onChange={(e) => setConfirmName(e.target.value)}
            placeholder={target?.name}
            data-testid="input-confirm-org-name"
          />
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete-org">Cancel</AlertDialogCancel>
            <Button
              variant="destructive"
              disabled={!nameMatches || deleteOrg.isPending}
              onClick={() => target && deleteOrg.mutate({ id: target.id, confirmName })}
              data-testid="button-confirm-delete-org"
            >
              {deleteOrg.isPending ? "Deleting..." : "Delete organisation"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
