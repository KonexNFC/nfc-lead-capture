import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Loader2, Trash2, Eye, ArrowLeft, Search, Shield, ShieldOff, RefreshCw, ExternalLink, UserPlus, IdCard, X,
} from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { apiRequest } from "@/lib/queryClient";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface AdminProfile {
  id: number;
  userId: number;
  name: string;
  title: string | null;
  company: string | null;
  slug: string;
  photoUrl: string | null;
  views: number;
  createdAt: string | null;
  ownerEmail: string | null;
  ownerCreatedAt: string | null;
  leadCount: number;
  profileNumber: number;
  isAdditional: boolean;
}

interface UserWithProfiles {
  id: number;
  email: string;
  isAdmin: boolean | null;
  createdAt: string;
  profile: AdminProfile | null;
  profiles?: AdminProfile[];
}

type TabKey = "users" | "profiles" | "recent";
type SearchField = "all" | "name" | "email" | "company" | "url";

const REFRESH_MS = 15_000;
const AUTO_REFRESH_KEY = "konex-admin-auto-refresh";
const PROFILE_BASE = "konexnfc.com/u/";

function photoSrc(url: string | null) {
  if (!url) return undefined;
  if (url.startsWith("http") || url.startsWith("/objects/")) return url;
  return `/objects/${url}`;
}

function timeAgo(date: string | null | undefined) {
  if (!date) return "-";
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(date).toLocaleDateString();
}

/** Turns "https://www.konexnfc.com/u/jane-doe/" or "/u/jane-doe" into "jane-doe". */
function normaliseUrlQuery(q: string) {
  return q
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/^[a-z0-9.-]+\.[a-z]{2,}(?=\/)/, "")
    .replace(/^\/?u\//, "")
    .replace(/^\//, "")
    .replace(/[/?#].*$/, "");
}

function matchesProfile(p: AdminProfile, q: string, field: SearchField) {
  const has = (v: string | null | undefined) => !!v && v.toLowerCase().includes(q);
  const urlQ = normaliseUrlQuery(q);
  const urlMatch = urlQ !== "" && p.slug.toLowerCase().includes(urlQ);
  switch (field) {
    case "name": return has(p.name);
    case "email": return has(p.ownerEmail);
    case "company": return has(p.company);
    case "url": return urlMatch;
    default: return has(p.name) || has(p.ownerEmail) || has(p.company) || has(p.title) || urlMatch;
  }
}

function matchesUser(u: UserWithProfiles, q: string, field: SearchField) {
  const profiles = u.profiles ?? (u.profile ? [u.profile] : []);
  const emailMatch = u.email.toLowerCase().includes(q);
  if (field === "email") return emailMatch;
  if (field === "all" && emailMatch) return true;
  return profiles.some((p) => matchesProfile({ ...p, ownerEmail: u.email }, q, field === "all" ? "all" : field));
}

function initialTab(): TabKey {
  const t = new URLSearchParams(window.location.search).get("tab");
  return t === "profiles" || t === "recent" ? t : "users";
}

export default function AdminUsers() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [tab, setTab] = useState<TabKey>(initialTab);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchField, setSearchField] = useState<SearchField>("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [profileType, setProfileType] = useState("all");
  const [recentRange, setRecentRange] = useState("7");
  const [autoRefresh, setAutoRefresh] = useState(() => localStorage.getItem(AUTO_REFRESH_KEY) !== "off");
  const [, forceTick] = useState(0);

  // Items that arrived while this page was open, highlighted as "New".
  const [newUserIds, setNewUserIds] = useState<Set<number>>(new Set());
  const [newProfileIds, setNewProfileIds] = useState<Set<number>>(new Set());
  const seenUsers = useRef<Set<number> | null>(null);
  const seenProfiles = useRef<Set<number> | null>(null);

  const refreshOptions = {
    refetchInterval: autoRefresh ? REFRESH_MS : (false as const),
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: autoRefresh,
    staleTime: 0,
  };

  const usersQuery = useQuery<UserWithProfiles[]>({ queryKey: ["/api/admin/users"], ...refreshOptions });
  const profilesQuery = useQuery<AdminProfile[]>({ queryKey: ["/api/admin/profiles"], ...refreshOptions });
  const users = usersQuery.data;
  const profiles = profilesQuery.data;

  const lastUpdated = Math.max(usersQuery.dataUpdatedAt || 0, profilesQuery.dataUpdatedAt || 0);
  const isFetching = usersQuery.isFetching || profilesQuery.isFetching;

  useEffect(() => {
    localStorage.setItem(AUTO_REFRESH_KEY, autoRefresh ? "on" : "off");
  }, [autoRefresh]);

  // Keep "updated Xs ago" and "Xm ago" labels current.
  useEffect(() => {
    const id = setInterval(() => forceTick((n) => n + 1), 5000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (tab === "users") url.searchParams.delete("tab");
    else url.searchParams.set("tab", tab);
    window.history.replaceState(null, "", url.toString());
  }, [tab]);

  // Spot new registrations / profiles between refreshes.
  useEffect(() => {
    if (!users) return;
    const ids = new Set(users.map((u) => u.id));
    if (seenUsers.current) {
      const fresh = users.filter((u) => !seenUsers.current!.has(u.id));
      if (fresh.length > 0) {
        setNewUserIds((prev) => new Set(Array.from(prev).concat(fresh.map((u) => u.id))));
        toast({
          title: fresh.length === 1 ? "New sign-up" : `${fresh.length} new sign-ups`,
          description: fresh.slice(0, 3).map((u) => u.email).join(", "),
        });
        queryClient.invalidateQueries({ queryKey: ["/api/admin/analytics"] });
      }
    }
    seenUsers.current = ids;
  }, [users]);

  useEffect(() => {
    if (!profiles) return;
    const ids = new Set(profiles.map((p) => p.id));
    if (seenProfiles.current) {
      const fresh = profiles.filter((p) => !seenProfiles.current!.has(p.id));
      if (fresh.length > 0) {
        setNewProfileIds((prev) => new Set(Array.from(prev).concat(fresh.map((p) => p.id))));
        toast({
          title: fresh.length === 1 ? "New profile created" : `${fresh.length} new profiles created`,
          description: fresh.slice(0, 3).map((p) => p.name).join(", "),
        });
      }
    }
    seenProfiles.current = ids;
  }, [profiles]);

  const deleteMutation = useMutation({
    mutationFn: async (userId: number) => {
      await apiRequest("DELETE", `/api/admin/users/${userId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/profiles"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/analytics"] });
      toast({ title: "User deleted", description: "The user account has been removed." });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const toggleAdminMutation = useMutation({
    mutationFn: async ({ userId, isAdmin }: { userId: number; isAdmin: boolean }) => {
      await apiRequest("PATCH", `/api/admin/users/${userId}/toggle-admin`, { isAdmin });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({ title: "Role updated", description: "User admin status has been changed." });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const q = searchQuery.trim().toLowerCase();

  const filteredUsers = useMemo(() => (users ?? []).filter((user) => {
    const matchesSearch = q === "" || matchesUser(user, q, searchField);
    const profileCount = user.profiles?.length ?? (user.profile ? 1 : 0);
    const matchesRole = roleFilter === "all" ||
      (roleFilter === "admin" && user.isAdmin) ||
      (roleFilter === "user" && !user.isAdmin) ||
      (roleFilter === "no-profile" && profileCount === 0) ||
      (roleFilter === "multi-profile" && profileCount > 1);
    return matchesSearch && matchesRole;
  }), [users, q, searchField, roleFilter]);

  const filteredProfiles = useMemo(() => (profiles ?? []).filter((p) => {
    const matchesSearch = q === "" || matchesProfile(p, q, searchField);
    const matchesType = profileType === "all" ||
      (profileType === "main" && !p.isAdditional) ||
      (profileType === "additional" && p.isAdditional);
    return matchesSearch && matchesType;
  }), [profiles, q, searchField, profileType]);

  const recentItems = useMemo(() => {
    const since = Date.now() - Number(recentRange) * 24 * 60 * 60 * 1000;
    const items: Array<
      | { kind: "signup"; at: string; user: UserWithProfiles }
      | { kind: "profile"; at: string; profile: AdminProfile }
    > = [];
    for (const u of users ?? []) {
      if (u.createdAt && new Date(u.createdAt).getTime() >= since &&
          (q === "" || matchesUser(u, q, searchField))) {
        items.push({ kind: "signup", at: u.createdAt, user: u });
      }
    }
    for (const p of profiles ?? []) {
      if (p.createdAt && new Date(p.createdAt).getTime() >= since &&
          (q === "" || matchesProfile(p, q, searchField))) {
        items.push({ kind: "profile", at: p.createdAt, profile: p });
      }
    }
    return items.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());
  }, [users, profiles, recentRange, q, searchField]);

  const additionalCount = profiles?.filter((p) => p.isAdditional).length ?? 0;

  if (usersQuery.isLoading || profilesQuery.isLoading) {
    return (
      <div className="flex justify-center p-12">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  const searchPlaceholder: Record<SearchField, string> = {
    all: "Search name, email, company or profile URL...",
    name: "Search by name...",
    email: "Search by email...",
    company: "Search by company...",
    url: `Paste a profile link or type e.g. ${PROFILE_BASE}jane`,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 flex-wrap">
        <Link href="/dashboard/admin">
          <Button variant="ghost" size="icon" data-testid="button-back-admin">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-3xl font-display font-bold" data-testid="text-users-title">Users &amp; Profiles</h1>
          <p className="text-muted-foreground">
            {users?.length ?? 0} accounts · {profiles?.length ?? 0} profiles ({additionalCount} additional)
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Switch
              id="auto-refresh"
              checked={autoRefresh}
              onCheckedChange={setAutoRefresh}
              data-testid="switch-auto-refresh"
            />
            <Label htmlFor="auto-refresh" className="text-sm cursor-pointer">Auto-refresh</Label>
          </div>
          <span className="text-xs text-muted-foreground" data-testid="text-last-updated">
            {isFetching ? "Updating..." : lastUpdated ? `Updated ${timeAgo(new Date(lastUpdated).toISOString())}` : ""}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => { usersQuery.refetch(); profilesQuery.refetch(); }}
            disabled={isFetching}
            title="Refresh now"
            data-testid="button-refresh"
          >
            <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <Select value={searchField} onValueChange={(v) => setSearchField(v as SearchField)}>
          <SelectTrigger className="w-[150px]" data-testid="select-search-field">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All fields</SelectItem>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="email">Email</SelectItem>
            <SelectItem value="company">Company</SelectItem>
            <SelectItem value="url">Profile URL</SelectItem>
          </SelectContent>
        </Select>
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={searchPlaceholder[searchField]}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-9"
            data-testid="input-search-users"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
              data-testid="button-clear-search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as TabKey)}>
        <TabsList>
          <TabsTrigger value="users" data-testid="tab-users">
            All Users <Badge variant="secondary" className="ml-2">{filteredUsers.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="profiles" data-testid="tab-profiles">
            All Profiles <Badge variant="secondary" className="ml-2">{filteredProfiles.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="recent" data-testid="tab-recent">
            Recent Sign-ups <Badge variant="secondary" className="ml-2">{recentItems.length}</Badge>
          </TabsTrigger>
        </TabsList>

        {/* ---------- All Users ---------- */}
        <TabsContent value="users" className="space-y-3">
          <div className="flex items-center gap-3">
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-[190px]" data-testid="select-role-filter">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All accounts</SelectItem>
                <SelectItem value="admin">Admins</SelectItem>
                <SelectItem value="user">Users</SelectItem>
                <SelectItem value="no-profile">No profile yet</SelectItem>
                <SelectItem value="multi-profile">More than one profile</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-muted-foreground">{filteredUsers.length} of {users?.length ?? 0} accounts</span>
          </div>
          <Card className="border-border/50">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Profiles</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                        {q || roleFilter !== "all" ? "No users match your search." : "No users found."}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((user) => {
                      const userProfiles = user.profiles ?? (user.profile ? [user.profile] : []);
                      const totalViews = userProfiles.reduce((sum, p) => sum + (p.views ?? 0), 0);
                      return (
                        <TableRow
                          key={user.id}
                          data-testid={`row-user-${user.id}`}
                          className={newUserIds.has(user.id) ? "bg-green-500/5" : undefined}
                        >
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarFallback className="text-xs bg-secondary font-bold">
                                  {user.email.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <span className="font-medium text-sm">{user.email}</span>
                              {newUserIds.has(user.id) && <Badge className="bg-green-600 text-white">New</Badge>}
                            </div>
                          </TableCell>
                          <TableCell>
                            {userProfiles.length === 0 ? (
                              <span className="text-muted-foreground text-sm">No profile</span>
                            ) : (
                              <div className="space-y-1">
                                {userProfiles.map((p) => (
                                  <div key={p.id} className="flex items-center gap-2">
                                    <div className="min-w-0">
                                      <p className="font-medium text-sm leading-tight">{p.name}</p>
                                      <a
                                        href={`/u/${p.slug}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-xs text-muted-foreground hover:underline"
                                      >
                                        /u/{p.slug}
                                      </a>
                                    </div>
                                    {p.isAdditional && <Badge variant="outline" className="text-xs">Additional</Badge>}
                                  </div>
                                ))}
                              </div>
                            )}
                          </TableCell>
                          <TableCell className="text-sm">{totalViews}</TableCell>
                          <TableCell>
                            {user.isAdmin ? (
                              <Badge variant="default">Admin</Badge>
                            ) : (
                              <Badge variant="secondary">User</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm" title={user.createdAt ? new Date(user.createdAt).toLocaleString() : undefined}>
                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "-"}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1">
                              <Link href={`/dashboard/admin/users/${user.id}`}>
                                <Button variant="ghost" size="icon" data-testid={`button-view-user-${user.id}`}>
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </Link>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    data-testid={`button-toggle-admin-${user.id}`}
                                    title={user.isAdmin ? "Remove admin" : "Make admin"}
                                  >
                                    {user.isAdmin ? <ShieldOff className="h-4 w-4 text-orange-500" /> : <Shield className="h-4 w-4" />}
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>{user.isAdmin ? "Remove Admin Access" : "Grant Admin Access"}</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      {user.isAdmin
                                        ? `This will remove admin privileges from ${user.email}. They will no longer be able to access the admin panel.`
                                        : `This will grant admin privileges to ${user.email}. They will be able to manage all users and data.`}
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => toggleAdminMutation.mutate({ userId: user.id, isAdmin: !user.isAdmin })}
                                      data-testid={`button-confirm-toggle-admin-${user.id}`}
                                    >
                                      {user.isAdmin ? "Remove Admin" : "Make Admin"}
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                              {!user.isAdmin && (
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="text-destructive" data-testid={`button-delete-user-${user.id}`}>
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete User</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This will permanently delete {user.email}'s account, all {userProfiles.length || ""} of their profiles, and all their leads. This action cannot be undone.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction
                                        onClick={() => deleteMutation.mutate(user.id)}
                                        className="bg-destructive text-destructive-foreground"
                                        data-testid={`button-confirm-delete-${user.id}`}
                                      >
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- All Profiles ---------- */}
        <TabsContent value="profiles" className="space-y-3">
          <div className="flex items-center gap-3">
            <Select value={profileType} onValueChange={setProfileType}>
              <SelectTrigger className="w-[190px]" data-testid="select-profile-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All profiles</SelectItem>
                <SelectItem value="main">Main profiles only</SelectItem>
                <SelectItem value="additional">Additional profiles only</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-muted-foreground">{filteredProfiles.length} of {profiles?.length ?? 0} profiles</span>
          </div>
          <Card className="border-border/50">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Profile</TableHead>
                    <TableHead>Profile URL</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Views</TableHead>
                    <TableHead>Leads</TableHead>
                    <TableHead>Created</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProfiles.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                        {q || profileType !== "all" ? "No profiles match your search." : "No profiles found."}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredProfiles.map((p) => (
                      <TableRow
                        key={p.id}
                        data-testid={`row-profile-${p.id}`}
                        className={newProfileIds.has(p.id) ? "bg-green-500/5" : undefined}
                      >
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={photoSrc(p.photoUrl)} alt={p.name} className="object-cover" />
                              <AvatarFallback className="text-xs bg-secondary font-bold">{p.name.charAt(0).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <p className="font-medium text-sm flex items-center gap-2">
                                {p.name}
                                {newProfileIds.has(p.id) && <Badge className="bg-green-600 text-white">New</Badge>}
                              </p>
                              {p.title && <p className="text-xs text-muted-foreground">{p.title}</p>}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <a
                            href={`/u/${p.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm hover:underline inline-flex items-center gap-1"
                            data-testid={`link-profile-${p.id}`}
                          >
                            /u/{p.slug}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </TableCell>
                        <TableCell>
                          <Link href={`/dashboard/admin/users/${p.userId}`}>
                            <span className="text-sm hover:underline cursor-pointer">{p.ownerEmail ?? `User #${p.userId}`}</span>
                          </Link>
                        </TableCell>
                        <TableCell className="text-sm">{p.company || <span className="text-muted-foreground">-</span>}</TableCell>
                        <TableCell>
                          {p.isAdditional ? (
                            <Badge variant="outline">Additional #{p.profileNumber}</Badge>
                          ) : (
                            <Badge variant="secondary">Main</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-sm">{p.views}</TableCell>
                        <TableCell className="text-sm">{p.leadCount}</TableCell>
                        <TableCell className="text-muted-foreground text-sm" title={p.createdAt ? new Date(p.createdAt).toLocaleString() : undefined}>
                          {p.createdAt ? new Date(p.createdAt).toLocaleDateString() : "-"}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ---------- Recent Sign-ups ---------- */}
        <TabsContent value="recent" className="space-y-3">
          <div className="flex items-center gap-3">
            <Select value={recentRange} onValueChange={setRecentRange}>
              <SelectTrigger className="w-[190px]" data-testid="select-recent-range">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">Last 24 hours</SelectItem>
                <SelectItem value="7">Last 7 days</SelectItem>
                <SelectItem value="30">Last 30 days</SelectItem>
                <SelectItem value="90">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-muted-foreground">
              {recentItems.filter((i) => i.kind === "signup").length} new accounts ·{" "}
              {recentItems.filter((i) => i.kind === "profile").length} new profiles
            </span>
          </div>
          <Card className="border-border/50">
            <CardContent className="p-0">
              {recentItems.length === 0 ? (
                <div className="h-24 flex items-center justify-center text-muted-foreground text-sm">
                  Nothing new in this period.
                </div>
              ) : (
                <div className="divide-y divide-border/50">
                  {recentItems.map((item) =>
                    item.kind === "signup" ? (
                      <div key={`u-${item.user.id}`} className="flex items-center gap-3 p-4" data-testid={`recent-user-${item.user.id}`}>
                        <div className="h-9 w-9 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center flex-shrink-0">
                          <UserPlus className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm">
                            <span className="font-medium">{item.user.email}</span> registered an account
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {(item.user.profiles?.length ?? 0) === 0
                              ? "No profile yet"
                              : `${item.user.profiles!.length} profile${item.user.profiles!.length > 1 ? "s" : ""}`}
                          </p>
                        </div>
                        {newUserIds.has(item.user.id) && <Badge className="bg-green-600 text-white">New</Badge>}
                        <Badge variant="secondary">Sign-up</Badge>
                        <span className="text-xs text-muted-foreground w-20 text-right" title={new Date(item.at).toLocaleString()}>
                          {timeAgo(item.at)}
                        </span>
                        <Link href={`/dashboard/admin/users/${item.user.id}`}>
                          <Button variant="ghost" size="icon" title="View user"><Eye className="h-4 w-4" /></Button>
                        </Link>
                      </div>
                    ) : (
                      <div key={`p-${item.profile.id}`} className="flex items-center gap-3 p-4" data-testid={`recent-profile-${item.profile.id}`}>
                        <div className="h-9 w-9 rounded-full bg-green-500/10 text-green-600 flex items-center justify-center flex-shrink-0">
                          <IdCard className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm">
                            <span className="font-medium">{item.profile.name}</span>
                            {item.profile.company ? ` (${item.profile.company})` : ""} profile created
                          </p>
                          <p className="text-xs text-muted-foreground">
                            <a href={`/u/${item.profile.slug}`} target="_blank" rel="noreferrer" className="hover:underline">
                              /u/{item.profile.slug}
                            </a>
                            {" · "}{item.profile.ownerEmail}
                          </p>
                        </div>
                        {newProfileIds.has(item.profile.id) && <Badge className="bg-green-600 text-white">New</Badge>}
                        <Badge variant="outline">{item.profile.isAdditional ? "Additional profile" : "Profile"}</Badge>
                        <span className="text-xs text-muted-foreground w-20 text-right" title={new Date(item.at).toLocaleString()}>
                          {timeAgo(item.at)}
                        </span>
                        <Link href={`/dashboard/admin/users/${item.profile.userId}`}>
                          <Button variant="ghost" size="icon" title="View owner"><Eye className="h-4 w-4" /></Button>
                        </Link>
                      </div>
                    ),
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
