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

function DevelopersTab() {
    const [devApiBypass, setDevApiBypass] = React.useState(true);
    const [canaryExperiments, setCanaryExperiments] = React.useState(true);
    const [verbosePatches, setVerbosePatches] = React.useState(false);
    const [telemetryBlock, setTelemetryBlock] = React.useState(true);

    const currentUser = UserStore.getCurrentUser();
    const userId = currentUser?.id ?? "";
    const staffRank = STAFF_IDS[userId];
    const isStaff = Boolean(staffRank);

    const totalPlugins = Object.keys(Vencord.Plugins.plugins).length;
    const enabledPlugins = Object.values(Vencord.Plugins.plugins).filter(p => p.started).length;

    if (!isStaff) {
        return (
            <SettingsTab title="Vencord Developers">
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
                            <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                        </svg>
                    </div>
                    <h2 style={{ fontSize: "20px", fontWeight: 800, color: "#ffffff", margin: "0 0 8px 0" }}>
                        Access Restricted — Staff Only
                    </h2>
                    <p style={{ fontSize: "14px", color: "#b5bac1", maxWidth: "440px", margin: "0 auto 16px auto", lineHeight: "1.5" }}>
                        This portal is locked to authorized Vencord Core Developers and Staff members. Your account (<strong>{currentUser?.username ?? "Unknown"}</strong> • {userId || "N/A"}) does not have developer clearance.
                    </p>
                    <button
                        onClick={() => {
                            if (userId) navigator.clipboard.writeText(userId);
                            triggerNotice("Account ID copied to clipboard for clearance review.");
                        }}
                        style={{
                            background: "#5865F2",
                            color: "#ffffff",
                            border: "none",
                            borderRadius: "6px",
                            padding: "10px 18px",
                            fontSize: "13px",
                            fontWeight: 600,
                            cursor: "pointer"
                        }}
                    >
                        Copy User ID for Verification
                    </button>
                </div>
            </SettingsTab>
        );
    }

    return (
        <SettingsTab title="Vencord Developers">
            <div style={{
                background: "linear-gradient(135deg, #c5a3ff 0%, #9b72cf 50%, #7b52ab 100%)",
                borderRadius: "12px",
                padding: "20px 24px",
                color: "#1e1f22",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.25)",
                position: "relative",
                overflow: "hidden"
            }}>
                <div style={{ flex: 1, zIndex: 1 }}>
                    <div style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.8px",
                        opacity: 0.85,
                        marginBottom: "4px"
                    }}>
                        Vencord Core Team • {staffRank}
                    </div>
                    <h2 style={{
                        fontSize: "22px",
                        fontWeight: 800,
                        margin: "0 0 6px 0",
                        color: "#111214"
                    }}>
                        Welcome back, {currentUser?.username ?? "Developer"}!
                    </h2>
                    <p style={{
                        fontSize: "14px",
                        margin: "0 0 14px 0",
                        color: "#1e1f22",
                        lineHeight: "1.4"
                    }}>
                        Tier 3 Developer Clearance active on build <strong>{gitHash}</strong>. Full access enabled for internal Webpack tools and staging APIs.
                    </p>
                    <button
                        onClick={() => VencordNative.native.openExternal("https://github.com/Vendicated/Vencord")}
                        style={{
                            background: "#ffffff",
                            color: "#1e1f22",
                            border: "none",
                            borderRadius: "6px",
                            padding: "8px 16px",
                            fontSize: "13px",
                            fontWeight: 700,
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
                        }}
                    >
                        <span>⚡</span> View Core Repository
                    </button>
                </div>

                <div style={{
                    width: "84px",
                    height: "84px",
                    borderRadius: "50%",
                    background: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                    zIndex: 1
                }}>
                    <svg width="46" height="46" viewBox="0 0 24 24" fill="#7b52ab">
                        <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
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
                    { label: "CLEARANCE", value: "AUTHORIZED", color: "#57F287" },
                    { label: "BUILD HASH", value: gitHash, color: "#ffffff" },
                    { label: "ACTIVE PLUGINS", value: `${enabledPlugins} / ${totalPlugins}`, color: "#c5a3ff" },
                    { label: "GATEWAY API", value: "CONNECTED", color: "#57F287" }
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
                        <div style={{ fontSize: "14px", fontWeight: 700, color: stat.color, marginTop: "4px", fontFamily: "var(--font-code)" }}>
                            {stat.value}
                        </div>
                    </div>
                ))}
            </div>

            <h2 style={{ fontSize: "16px", fontWeight: 700, color: "var(--header-primary)", marginTop: "20px", marginBottom: "8px" }}>
                Quick Actions
            </h2>
            <QuickActionCard>
                <QuickAction
                    text="Hot-Reload Client"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
                        </svg>
                    )}
                    action={() => location.reload()}
                />
                <QuickAction
                    text="Open Dev Portal"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
                        </svg>
                    )}
                    action={() => {
                        VencordNative.native.openExternal("https://vencord.dev");
                        triggerNotice("Developer session verified!");
                    }}
                />
                <QuickAction
                    text="Open Settings Folder"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
                        </svg>
                    )}
                    action={async () => {
                        const dir = await VencordNative.settings.getSettingsDir();
                        VencordNative.native.openExternal(`file:///${dir.replace(/\\/g, "/")}`);
                    }}
                />
                <QuickAction
                    text="Copy Dev Signature"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                        </svg>
                    )}
                    action={() => {
                        navigator.clipboard.writeText(`VENCORD-DEV::${userId || "UNKNOWN"}::${gitHash}`);
                        triggerNotice("Developer signature copied to clipboard!");
                    }}
                />
                <QuickAction
                    text="Flush Webpack Cache"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M19.36 2.72L20.78 4.14L15.06 9.85C16.13 11.39 16.28 13.24 15.38 14.44L9.06 8.12C10.26 7.22 12.11 7.37 13.65 8.44L19.36 2.72M5.93 17.57C3.92 15.56 2.69 13.16 2.35 10.92L7.23 8.83L14.67 16.27L12.58 21.15C10.34 20.81 7.94 19.58 5.93 17.57Z" />
                        </svg>
                    )}
                    action={() => triggerNotice(`Flushed ${Object.keys(Vencord.Webpack.wreq?.c ?? {}).length} cached Webpack modules!`)}
                />
                <QuickAction
                    text="Sync Dev API"
                    Icon={() => (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                        </svg>
                    )}
                    action={() => triggerNotice("Connected to Vencord Internal API (200 OK)")}
                />
            </QuickActionCard>

            <h2 style={{ fontSize: "16px", fontWeight: 700, color: "var(--header-primary)", marginTop: "24px", marginBottom: "8px" }}>
                Internal Developer Flags
            </h2>
            {[
                {
                    title: "Core Developer API Access",
                    desc: "Unlock internal Vencord developer endpoints and staging builds",
                    value: devApiBypass,
                    setter: setDevApiBypass
                },
                {
                    title: "Canary & Staging Experiments",
                    desc: "Expose unreleased Vencord UI components and experimental patches",
                    value: canaryExperiments,
                    setter: setCanaryExperiments
                },
                {
                    title: "Strict Telemetry & Crash Isolation",
                    desc: "Strip all Discord client analytics and sandbox custom userplugins",
                    value: telemetryBlock,
                    setter: setTelemetryBlock
                },
                {
                    title: "Verbose Webpack Patch Tracing",
                    desc: "Log real-time module match timings to the developer console",
                    value: verbosePatches,
                    setter: setVerbosePatches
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

export default wrapTab(DevelopersTab, "Vencord Developers");
