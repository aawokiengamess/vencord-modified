/*
 * Vencord, a modification for Discord's desktop app
 * Copyright (c) 2022 Vendicated and contributors
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

import ErrorBoundary from "@components/ErrorBoundary";
import BadgeAPIPlugin from "@plugins/_api/badges";
import { ComponentType, HTMLProps } from "react";

export const enum BadgePosition {
    START,
    END
}

export enum BadgeRarity {
    COMMON = 1, // label hidden
    RARE = 2,
    EPIC = 3,
    MYTHIC = 5
}

export interface ProfileBadge {
    /**
     * Badge id, unused by vencord, required by discord
     */
    id: string,
    /** The tooltip to show on hover. Required for image badges */
    description?: string;
    /** Custom component for the badge (tooltip not included) */
    component?: ComponentType<ProfileBadge & BadgeUserArgs>;
    /** The custom image to use */
    iconSrc?: string;
    link?: string;
    /** Action to perform when you click the badge */
    onClick?(event: React.MouseEvent, props: ProfileBadge & BadgeUserArgs): void;
    /** Action to perform when you right click the badge */
    onContextMenu?(event: React.MouseEvent, props: ProfileBadge & BadgeUserArgs): void;
    /** Should the user display this badge? */
    shouldShow?(userInfo: BadgeUserArgs): boolean;
    /** Optional props (e.g. style) for the badge, ignored for component badges */
    props?: HTMLProps<HTMLImageElement>;
    /** Insert at start or end? */
    position?: BadgePosition;
    /** The badge name to display, Discord uses this. Required for component badges */
    key?: string;
    /** Badge title in the directory modal */
    name?: string;
    /** Text in the directory modal's description card */
    detail?: string;
    /** Text next to "unlocked" in the directory modal header */
    infoLabel?: string;
    /** Higher resolution image for the directory modal */
    largeIconSrc?: string;
    /** ISO date shown as "Unlocked <date>" */
    obtainedAt?: string;
    /** Rarity label in the directory modal */
    rarity?: BadgeRarity;

    /**
     * Allows dynamically returning multiple badges.
     * Must not call hooks
     */
    getBadges?(userInfo: BadgeUserArgs): ProfileBadge[];
}

export interface DirectoryBadge {
    badge_id: string;
    name: string;
    description: string;
    info_label: string;
    rarity: BadgeRarity;
    simple_icon_url: string;
    complex_icon_static_url: string;
    obtained_at?: string;
    is_earnable: false;
    owned: true;
    hidden: false;
    tiers: [];
}

// ============================================================================
// LIVE GITHUB GIST SYNC CONFIG
// Replace GIST_ID with your GitHub Gist ID containing a file named "badges.json"
// ============================================================================
export const BADGE_GIST_ID = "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";
export const BADGE_GIST_FILENAME = "badges.json";

const svgToDataUrl = (svg: string) =>
    `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export interface SyncBadgeDef {
    key: string;
    name: string;
    category: "Vencord Badges" | "Custom" | "Discord Official";
    description: string;
    iconSrc: string;
    rarity: BadgeRarity;
}

export const SYNC_BADGE_CATALOG: SyncBadgeDef[] = [
    // Vencord Badges
    {
        key: "vencord_staff",
        name: "Vencord Staff",
        category: "Vencord Badges",
        description: "Vencord Staff",
        iconSrc: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><linearGradient id="vs" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c5a3ff"/><stop offset="100%" stop-color="#7b52ab"/></linearGradient></defs><circle cx="12" cy="12" r="11" fill="url(#vs)"/><path fill="#fff" d="M12 4L6 7v4.5c0 4.1 2.6 7.9 6 9 3.4-1.1 6-4.9 6-9V7l-6-3zm-1 11.2l-3-3 1.4-1.4 1.6 1.6 3.6-3.6 1.4 1.4-5 5z"/></svg>`),
        rarity: BadgeRarity.MYTHIC
    },
    {
        key: "vencord_contributor",
        name: "Vencord Contributor",
        category: "Vencord Badges",
        description: "Vencord Contributor",
        iconSrc: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#f6d365"/><path fill="#1e1f22" d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>`),
        rarity: BadgeRarity.EPIC
    },

    // Custom Redfield Badges
    {
        key: "redfield_hr",
        name: "Redfield Elementary Schools HR",
        category: "Custom",
        description: "Redfield Elementary Schools — High Rank",
        iconSrc: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#e74c3c"/><path fill="#fff" d="M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.3 6.8 19l1-5.8-4.2-4.1 5.8-.8z"/></svg>`),
        rarity: BadgeRarity.MYTHIC
    },
    {
        key: "redfield_lr",
        name: "Redfield Elementary Schools LR",
        category: "Custom",
        description: "Redfield Elementary Schools — Low Rank",
        iconSrc: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#3498db"/><path fill="#fff" d="M12 4L4 8l8 4 8-4-8-4zm0 10l-6-3v4l6 3 6-3v-4l-6 3z"/></svg>`),
        rarity: BadgeRarity.RARE
    },
    {
        key: "redfield_staff",
        name: "Redfield Elementary Schools Staff",
        category: "Custom",
        description: "Redfield Elementary Schools — Staff Team",
        iconSrc: svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2ecc71"/><path fill="#fff" d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm-1.06 13.54L7.4 12l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41-5.64 5.66z"/></svg>`),
        rarity: BadgeRarity.EPIC
    },

    // Official Discord Badges
    {
        key: "discord_staff",
        name: "Discord Staff",
        category: "Discord Official",
        description: "Discord Staff",
        iconSrc: "https://cdn.discordapp.com/badge-icons/5e74e9b61934fc1f67c65515d1f7e60d.png",
        rarity: BadgeRarity.MYTHIC
    },
    {
        key: "partner",
        name: "Partnered Server Owner",
        category: "Discord Official",
        description: "Partnered Server Owner",
        iconSrc: "https://cdn.discordapp.com/badge-icons/3f9748e53446a137a052f3454e2de41e.png",
        rarity: BadgeRarity.EPIC
    },
    {
        key: "hypesquad_events",
        name: "HypeSquad Events",
        category: "Discord Official",
        description: "HypeSquad Events",
        iconSrc: "https://cdn.discordapp.com/badge-icons/bf01d1073931f921909045f3a39fd264.png",
        rarity: BadgeRarity.EPIC
    },
    {
        key: "bughunter_green",
        name: "Discord Bug Hunter (Tier 1)",
        category: "Discord Official",
        description: "Discord Bug Hunter",
        iconSrc: "https://cdn.discordapp.com/badge-icons/2717692c7dca7287b35227250b8bf663.png",
        rarity: BadgeRarity.RARE
    },
    {
        key: "bughunter_gold",
        name: "Discord Bug Hunter (Gold)",
        category: "Discord Official",
        description: "Discord Bug Hunter",
        iconSrc: "https://cdn.discordapp.com/badge-icons/848f79194d4be5ff5f81505cbd0ce1e6.png",
        rarity: BadgeRarity.EPIC
    },
    {
        key: "mod_alumni",
        name: "Moderator Programs Alumni",
        category: "Discord Official",
        description: "Moderator Programs Alumni",
        iconSrc: "https://cdn.discordapp.com/badge-icons/fee1624003e2fee35cb398e125dc479b.png",
        rarity: BadgeRarity.EPIC
    },
    {
        key: "early_supporter",
        name: "Early Supporter",
        category: "Discord Official",
        description: "Early Supporter",
        iconSrc: "https://cdn.discordapp.com/badge-icons/7060786766c9c840eb3019e725d2b358.png",
        rarity: BadgeRarity.RARE
    },
    {
        key: "bot_dev",
        name: "Early Verified Bot Developer",
        category: "Discord Official",
        description: "Early Verified Bot Developer",
        iconSrc: "https://cdn.discordapp.com/badge-icons/6df5892e0f35b051f8b61eace34f4967.png",
        rarity: BadgeRarity.RARE
    },
    {
        key: "active_dev",
        name: "Active Developer",
        category: "Discord Official",
        description: "Active Developer",
        iconSrc: "https://cdn.discordapp.com/badge-icons/6bdc42827a38498929a4920da12695d9.png",
        rarity: BadgeRarity.COMMON
    },
    {
        key: "orb_profile",
        name: "Discord Orb Badge",
        category: "Discord Official",
        description: "Collected from the Orbs Store",
        iconSrc: "https://cdn.discordapp.com/badge-icons/83d8a1eb09a8d64e59233eec5d4d5c2d.png",
        rarity: BadgeRarity.RARE
    },
    {
        key: "quest_completed",
        name: "Completed a Quest",
        category: "Discord Official",
        description: "Completed a Quest",
        iconSrc: "https://cdn.discordapp.com/badge-icons/7d9ae358c8c5e118768335dbe68b4fb8.png",
        rarity: BadgeRarity.COMMON
    }
];

// Fallback hardcoded badges shown immediately even before network sync completes
const FALLBACK_USER_BADGES: Record<string, string[]> = {
    "1286807101225697354": ["vencord_staff", "vencord_contributor", "redfield_hr"]
};

let remoteUserBadges: Record<string, string[]> = { ...FALLBACK_USER_BADGES };

export function getSyncedUserBadges(): Record<string, string[]> {
    return remoteUserBadges;
}

export function setSyncedUserBadges(next: Record<string, string[]>) {
    remoteUserBadges = next;
}

export async function refreshRemoteBadges(): Promise<Record<string, string[]>> {
    if (!BADGE_GIST_ID || BADGE_GIST_ID === "YOUR_GIST_ID_HERE") {
        return remoteUserBadges;
    }

    try {
        const res = await fetch(`https://api.github.com/gists/${BADGE_GIST_ID}?t=${Date.now()}`, {
            headers: { Accept: "application/vnd.github+json" }
        });
        if (!res.ok) return remoteUserBadges;

        const data = await res.json();
        const fileContent = data?.files?.[BADGE_GIST_FILENAME]?.content;
        if (fileContent) {
            const parsed = JSON.parse(fileContent);
            if (parsed && typeof parsed === "object") {
                remoteUserBadges = parsed;
            }
        }
    } catch (err) {
        console.error("[VencordBadges] Failed to sync remote badges:", err);
    }

    return remoteUserBadges;
}

// Initial fetch on startup + automatic sync every 30 seconds across all clients
refreshRemoteBadges();
setInterval(refreshRemoteBadges, 30_000);

const Badges = new Set<ProfileBadge>();

/**
 * Register a new badge with the Badges API
 * @param badge The badge to register
 */
export function addProfileBadge(badge: ProfileBadge) {
    badge.component &&= ErrorBoundary.wrap(badge.component, { noop: true });
    Badges.add(badge);
}

/**
 * Unregister a badge from the Badges API
 * @param badge The badge to remove
 */
export function removeProfileBadge(badge: ProfileBadge) {
    return Badges.delete(badge);
}

/**
 * Inject badges into the profile badges array.
 * You probably don't need to use this.
 */
export function _getBadges(args: BadgeUserArgs) {
    const badges = [] as ProfileBadge[];
    for (const badge of Badges) {
        if (badge.shouldShow && !badge.shouldShow(args)) {
            continue;
        }

        const b = badge.getBadges
            ? badge.getBadges(args).map(badge => ({
                ...args,
                ...badge,
                component: badge.component && ErrorBoundary.wrap(badge.component, { noop: true })
            }))
            : [{ ...args, ...badge }];

        if (badge.position === BadgePosition.START) {
            badges.unshift(...b);
        } else {
            badges.push(...b);
        }
    }

    const assignedKeys = remoteUserBadges[args.userId];
    if (assignedKeys && Array.isArray(assignedKeys)) {
        for (let i = assignedKeys.length - 1; i >= 0; i--) {
            const def = SYNC_BADGE_CATALOG.find(b => b.key === assignedKeys[i]);
            if (def) {
                badges.unshift({
                    ...args,
                    id: `synced_${def.key}_${args.userId}`,
                    name: def.name,
                    description: def.description,
                    iconSrc: def.iconSrc,
                    rarity: def.rarity,
                    position: BadgePosition.START
                });
            }
        }
    }

    const donorBadges = BadgeAPIPlugin.getDonorBadges(args.userId);
    if (donorBadges) {
        badges.unshift(
            ...donorBadges.map(badge => ({
                ...args,
                ...badge,
            }))
        );
    }

    return badges;
}

export interface BadgeUserArgs {
    userId: string;
    guildId: string;
}
