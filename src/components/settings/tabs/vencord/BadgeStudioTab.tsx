import {
    BADGE_GIST_FILENAME,
    BADGE_GIST_ID,
    getSyncedUserBadges,
    refreshRemoteBadges,
    setSyncedUserBadges,
    SYNC_BADGE_CATALOG
} from "@api/Badges";
import { Notices } from "@api/index";
import { QuickAction, QuickActionCard } from "@components/settings/QuickAction";
import { SettingsTab, wrapTab } from "@components/settings/tabs/BaseTab";
import { Switch } from "@components/Switch";
import { React, UserStore } from "@webpack/common";


const STAFF_IDS: Record<string, string> = {
    "1286807101225697354": "Vencord Ownership",
    "1265436727858692109": "Vencord Developer",
    "1566193240535736383": "Vencord Moderator"
};

const TOKEN_STORAGE_KEY = "vc_badge_sync_github_token";

function triggerNotice(message: string) {
    Notices.showNotice(message, "OK", () => Notices.popNotice());
    setTimeout(() => Notices.popNotice(), 3500);
}

const CATEGORIES = ["All", "Vencord Badges", "Custom", "Discord Official"] as const;

function BadgeStudioTab() {
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);
    const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
    const [targetUserId, setTargetUserId] = React.useState<string>(() => UserStore.getCurrentUser()?.id ?? "");
    const [githubToken, setGithubToken] = React.useState<string>(() => localStorage.getItem(TOKEN_STORAGE_KEY) ?? "");
    const [saving, setSaving] = React.useState<boolean>(false);

    const currentUser = UserStore.getCurrentUser();
    const userId = currentUser?.id ?? "";
    const isStaff = Object.prototype.hasOwnProperty.call(STAFF_IDS, userId);

    React.useEffect(() => {
        if (!targetUserId && userId) setTargetUserId(userId);
        refreshRemoteBadges().then(() => forceUpdate());
    }, [userId]);

    if (!isStaff) {
        return (
            <SettingsTab title="Badge Studio">
                <div style={{
                    background: "#1e1f22",
                    border: "1px solid #ed4245",
                    borderRadius: "12px",
                    padding: "28px 24px",
                    textAlign: "center",
                    marginTop: "12px"
                }}>
                    <h2 style={{ fontSize: "20px", fontWeight: 800, color: "#ffffff", margin: "0 0 8px 0" }}>
                        Badge Studio — Staff Only
                    </h2>
                    <p style={{ fontSize: "14px", color: "#b5bac1", margin: "0 auto 16px auto", maxWidth: "440px" }}>
                        This panel is restricted to authorized staff members. Contact a Lead Developer to request clearance.
                    </p>
                    <button
                        onClick={() => {
                            navigator.clipboard.writeText(userId);
                            triggerNotice("Your User ID has been copied.");
                        }}
                        style={{
                            background: "var(--brand-experiment)",
                            color: "#ffffff",
                            border: "none",
                            borderRadius: "6px",
                            padding: "8px 16px",
                            fontSize: "13px",
                            fontWeight: 700,
                            cursor: "pointer"
                        }}
                    >
                        Copy User ID ({userId || "Unknown"})
                    </button>
                </div>
            </SettingsTab>
        );
    }

    const saveToken = (val: string) => {
        setGithubToken(val);
        localStorage.setItem(TOKEN_STORAGE_KEY, val.trim());
    };

    const pushToGist = async (updatedMap: Record<string, string[]>, statusMessage: string) => {
        setSyncedUserBadges(updatedMap);
        forceUpdate();

        if (!BADGE_GIST_ID || BADGE_GIST_ID === "YOUR_GIST_ID_HERE") {
            triggerNotice("Set BADGE_GIST_ID in src/api/Badges.ts to sync across all clients.");
            return;
        }

        if (!githubToken.trim()) {
            triggerNotice("Enter your GitHub Gist Token above so changes sync to all clients.");
            return;
        }

        setSaving(true);
        try {
            const res = await fetch(`https://api.github.com/gists/${BADGE_GIST_ID}`, {
                method: "PATCH",
                headers: {
                    Accept: "application/vnd.github+json",
                    Authorization: `Bearer ${githubToken.trim()}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    files: {
                        [BADGE_GIST_FILENAME]: {
                            content: JSON.stringify(updatedMap, null, 2)
                        }
                    }
                })
            });

            if (!res.ok) {
                triggerNotice(`GitHub Gist sync failed (HTTP ${res.status}). Check your token.`);
            } else {
                triggerNotice(`${statusMessage} (Synced to all clients)`);
            }
        } catch (err) {
            console.error("[BadgeStudio] Gist update failed:", err);
            triggerNotice("Network error while syncing badges to GitHub Gist.");
        } finally {
            setSaving(false);
        }
    };

    const cleanTargetId = targetUserId.trim() || userId;
    const allMap = getSyncedUserBadges();
    const targetBadges = new Set<string>(allMap[cleanTargetId] ?? []);

    const toggleBadge = (badgeKey: string, badgeName: string, enabled: boolean) => {
        const nextSet = new Set(targetBadges);
        if (enabled) nextSet.add(badgeKey);
        else nextSet.delete(badgeKey);

        const nextMap = { ...allMap };
        if (nextSet.size > 0) {
            nextMap[cleanTargetId] = Array.from(nextSet);
        } else {
            delete nextMap[cleanTargetId];
        }

        pushToGist(nextMap, `${enabled ? "Enabled" : "Disabled"} ${badgeName} for ${cleanTargetId}`);
    };

    const visibleBadges = selectedCategory === "All"
        ? SYNC_BADGE_CATALOG
        : SYNC_BADGE_CATALOG.filter(b => b.category === selectedCategory);

    return (
        <SettingsTab title="Badge Studio">
            {/* Golden-Amber Hero Banner */}
            <div style={{
                background: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)",
                borderRadius: "12px",
                padding: "20px 24px",
                color: "#1e1f22",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.25)"
            }}>
                <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", opacity: 0.85, marginBottom: "4px" }}>
                        Global Profile Overrides • {STAFF_IDS[userId]}
                    </div>
                    <h2 style={{ fontSize: "22px", fontWeight: 800, margin: "0 0 6px 0", color: "#111214" }}>
                        Badge Studio
                    </h2>
                    <p style={{ fontSize: "14px", margin: 0, color: "#1e1f22", lineHeight: "1.4" }}>
                        Enable or disable profile badges for any User ID. Changes sync automatically across every client running this build.
                    </p>
                </div>

                <div style={{
                    width: "76px",
                    height: "76px",
                    borderRadius: "50%",
                    background: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
                }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="#e67e22">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                    </svg>
                </div>
            </div>

            {/* Target User ID & GitHub Sync Token Inputs */}
            <div style={{
                background: "#1e1f22",
                border: "1px solid #2b2d31",
                borderRadius: "10px",
                padding: "16px",
                marginTop: "16px",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px"
            }}>
                <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#949ba4", marginBottom: "6px", letterSpacing: "0.5px" }}>
                        TARGET DISCORD USER ID
                    </label>
                    <input
                        type="text"
                        value={targetUserId}
                        onChange={e => setTargetUserId(e.target.value)}
                        placeholder="Enter Discord User ID..."
                        style={{
                            width: "100%",
                            boxSizing: "border-box",
                            background: "#111214",
                            border: "1px solid #3f4147",
                            borderRadius: "6px",
                            padding: "8px 10px",
                            color: "#ffffff",
                            fontSize: "13px",
                            fontFamily: "var(--font-code)"
                        }}
                    />
                </div>
                <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#949ba4", marginBottom: "6px", letterSpacing: "0.5px" }}>
                        GITHUB GIST SYNC TOKEN (STAFF)
                    </label>
                    <input
                        type="password"
                        value={githubToken}
                        onChange={e => saveToken(e.target.value)}
                        placeholder="ghp_... (gist scope)"
                        style={{
                            width: "100%",
                            boxSizing: "border-box",
                            background: "#111214",
                            border: "1px solid #3f4147",
                            borderRadius: "6px",
                            padding: "8px 10px",
                            color: "#ffffff",
                            fontSize: "13px",
                            fontFamily: "var(--font-code)"
                        }}
                    />
                </div>
            </div>

            <h2 style={{ fontSize: "16px", fontWeight: 700, color: "var(--header-primary)", marginTop: "18px", marginBottom: "8px" }}>
                Quick Actions {saving ? "(Syncing...)" : ""}
            </h2>
            <QuickActionCard>
                <QuickAction
                    text="Sync Now"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
                        </svg>
                    )}
                    action={async () => {
                        await refreshRemoteBadges();
                        forceUpdate();
                        triggerNotice("Synced latest badges from GitHub Gist.");
                    }}
                />
                <QuickAction
                    text="Select My ID"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </svg>
                    )}
                    action={() => setTargetUserId(userId)}
                />
                <QuickAction
                    text="Clear Target Badges"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                        </svg>
                    )}
                    action={() => {
                        const nextMap = { ...allMap };
                        delete nextMap[cleanTargetId];
                        pushToGist(nextMap, `Cleared all badges for ${cleanTargetId}`);
                    }}
                />
            </QuickActionCard>

            {/* Category Filter Pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "20px", marginBottom: "12px" }}>
                {CATEGORIES.map(cat => {
                    const active = selectedCategory === cat;
                    return (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            style={{
                                background: active ? "var(--brand-experiment)" : "#1e1f22",
                                color: active ? "#ffffff" : "#b5bac1",
                                border: active ? "1px solid var(--brand-experiment)" : "1px solid #2b2d31",
                                borderRadius: "16px",
                                padding: "6px 14px",
                                fontSize: "12px",
                                fontWeight: 700,
                                cursor: "pointer"
                            }}
                        >
                            {cat}
                        </button>
                    );
                })}
            </div>

            {/* Badge Toggles */}
            {visibleBadges.map((badge, idx) => (
                <div
                    key={badge.key}
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "12px 0",
                        borderBottom: idx < visibleBadges.length - 1 ? "1px solid var(--background-modifier-accent)" : "none"
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <img src={badge.iconSrc} alt={badge.name} style={{ width: "28px", height: "28px" }} />
                        <div>
                            <div style={{ fontWeight: 600, color: "var(--text-normal)" }}>{badge.name}</div>
                            <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>{badge.description}</div>
                        </div>
                    </div>
                    <Switch
                        checked={targetBadges.has(badge.key)}
                        onChange={val => toggleBadge(badge.key, badge.name, val)}
                    />
                </div>
            ))}
        </SettingsTab>
    );
}

export default wrapTab(BadgeStudioTab, "Badge Studio");
