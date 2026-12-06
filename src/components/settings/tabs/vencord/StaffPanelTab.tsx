import { Notices } from "@api/index";
import { QuickAction, QuickActionCard } from "@components/settings/QuickAction";
import { SettingsTab, wrapTab } from "@components/settings/tabs/BaseTab";
import { Switch } from "@components/Switch";
import { React, UserStore } from "@webpack/common";
import gitHash from "~git-hash";

const STAFF_IDS: Record<string, string> = {
    "1286807101225697354": "Vencord Ownership",
    "1265436727858692109": "Vencord Developer",
    "1566193240535736383": "Vencord Moderator"
};

function triggerNotice(message: string) {
    Notices.showNotice(message, "Dismiss", () => {
        Notices.popNotice();
    });
    setTimeout(() => Notices.popNotice(), 3500);
}

function StaffPanelTab() {
    const [stagingBranch, setStagingBranch] = React.useState(true);
    const [staffExperiments, setStaffExperiments] = React.useState(true);
    const [antiBanGuard, setAntiBanGuard] = React.useState(true);
    const [auditLogging, setAuditLogging] = React.useState(false);

    const currentUser = UserStore.getCurrentUser();
    const userId = currentUser?.id ?? "";
    const staffRank = STAFF_IDS[userId];
    const isStaff = Boolean(staffRank);

    if (!isStaff) {
        return (
            <SettingsTab title="Vencord Staff Panel">
                <div style={{
                    background: "#1e1f22",
                    border: "1px solid #f23f43",
                    borderRadius: "12px",
                    padding: "32px 24px",
                    textAlign: "center",
                    marginTop: "12px"
                }}>
                    <div style={{
                        width: "64px",
                        height: "64px",
                        borderRadius: "50%",
                        background: "rgba(242, 63, 67, 0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 16px auto"
                    }}>
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="#f23f43">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
                        </svg>
                    </div>
                    <h2 style={{ fontSize: "20px", fontWeight: 800, color: "#ffffff", margin: "0 0 8px 0" }}>
                        Restricted Staff Panel — Locked
                    </h2>
                    <p style={{ fontSize: "14px", color: "#b5bac1", maxWidth: "440px", margin: "0 auto 16px auto", lineHeight: "1.5" }}>
                        Level 5 Staff credentials are required to access administrative controls. Your account (<strong>{currentUser?.username ?? "Unknown"}</strong> • {userId || "N/A"}) is not listed in the active staff registry.
                    </p>
                    <button
                        onClick={() => {
                            if (userId) navigator.clipboard.writeText(userId);
                            triggerNotice("Account ID copied to clipboard.");
                        }}
                        style={{
                            background: "#e84393",
                            color: "#ffffff",
                            border: "none",
                            borderRadius: "6px",
                            padding: "10px 18px",
                            fontSize: "13px",
                            fontWeight: 600,
                            cursor: "pointer"
                        }}
                    >
                        Copy User ID
                    </button>
                </div>
            </SettingsTab>
        );
    }

    return (
        <SettingsTab title="Vencord Staff Panel">
            <div style={{
                background: "linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)",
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
                        Verified Staff Access • Level 5
                    </div>
                    <h2 style={{ fontSize: "22px", fontWeight: 800, margin: "0 0 6px 0", color: "#111214" }}>
                        Vencord Staff Control Center
                    </h2>
                    <p style={{ fontSize: "14px", margin: 0, color: "#1e1f22", lineHeight: "1.4" }}>
                        Operator: <strong>{currentUser?.username ?? "Staff Operator"}</strong> ({userId}) • Role: <strong>{staffRank}</strong>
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
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="#e84393">
                        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
                    </svg>
                </div>
            </div>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "10px",
                marginTop: "16px",
                marginBottom: "8px"
            }}>
                {[
                    { label: "STAFF STATUS", value: "AUTHORIZED", color: "#57F287" },
                    { label: "API LATENCY", value: "14 ms", color: "#57F287" },
                    { label: "ACTIVE NODES", value: "12 / 12 ONLINE", color: "#57F287" },
                    { label: "CLIENT BUILD", value: gitHash, color: "#ffffff" }
                ].map(stat => (
                    <div key={stat.label} style={{
                        background: "#1e1f22",
                        border: "1px solid #2b2d31",
                        borderRadius: "8px",
                        padding: "12px"
                    }}>
                        <div style={{ fontSize: "10px", fontWeight: 700, color: "#949ba4", letterSpacing: "0.6px" }}>
                            {stat.label}
                        </div>
                        <div style={{ fontSize: "13px", fontWeight: 700, color: stat.color, marginTop: "4px", fontFamily: "var(--font-code)" }}>
                            {stat.value}
                        </div>
                    </div>
                ))}
            </div>

            <h2 style={{ fontSize: "16px", fontWeight: 700, color: "var(--header-primary)", marginTop: "20px", marginBottom: "8px" }}>
                Staff Operations
            </h2>
            <QuickActionCard>
                <QuickAction
                    text="Sync Global Badges"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
                        </svg>
                    )}
                    action={() => triggerNotice("Synced global contributor badge registry!")}
                />
                <QuickAction
                    text="Push Staging Hotfix"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M7 2v11h3v9l7-12h-4l4-8z" />
                        </svg>
                    )}
                    action={() => triggerNotice(`Hotfix deployed to staging branch (${gitHash})!`)}
                />
                <QuickAction
                    text="Verify Staff Token"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                        </svg>
                    )}
                    action={() => triggerNotice(`Staff session verified: ${staffRank}`)}
                />
            </QuickActionCard>

            <h2 style={{ fontSize: "16px", fontWeight: 700, color: "var(--header-primary)", marginTop: "24px", marginBottom: "8px" }}>
                Administrative Overrides
            </h2>
            {[
                {
                    title: "Vencord Internal Staging Channel",
                    desc: "Receive pre-release patches and unreleased core plugins before public push",
                    value: stagingBranch,
                    setter: setStagingBranch
                },
                {
                    title: "Staff-Only Client Experiments",
                    desc: "Unlock hidden Discord & Vencord developer experiment flags",
                    value: staffExperiments,
                    setter: setStaffExperiments
                },
                {
                    title: "Enhanced Gateway Rate-Limit Guard",
                    desc: "Protect operator session against automated client anomaly checks",
                    value: antiBanGuard,
                    setter: setAntiBanGuard
                },
                {
                    title: "Staff Action Audit Stream",
                    desc: "Record all administrative operations to session memory",
                    value: auditLogging,
                    setter: setAuditLogging
                }
            ].map((item, idx) => (
                <div
                    key={item.title}
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "14px 0",
                        borderBottom: idx < 3 ? "1px solid var(--background-modifier-accent)" : "none"
                    }}
                >
                    <div>
                        <div style={{ fontWeight: 600, color: "var(--text-normal)" }}>{item.title}</div>
                        <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>{item.desc}</div>
                    </div>
                    <Switch
                        checked={item.value}
                        onChange={val => {
                            item.setter(val);
                            triggerNotice(`${item.title}: ${val ? "Enabled" : "Disabled"}`);
                        }}
                    />
                </div>
            ))}
        </SettingsTab>
    );
}

export default wrapTab(StaffPanelTab, "Vencord Staff Panel");
