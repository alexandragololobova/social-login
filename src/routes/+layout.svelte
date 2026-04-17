<script lang="ts">
	import '../app.css';
	import type { LayoutData } from './$types';
	
	let { data, children }: { data: LayoutData; children: any } = $props();
</script>

{#if data.user}
    <nav>
        <a href="/profile" class="brand">
            <div class="brand-mark">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                </svg>
            </div>
            <span class="brand-name">Social Login</span>
        </a>

        <div class="nav-right">
            <div class="user-chip">
                <div class="user-avatar">{data.user.nickname[0].toUpperCase()}</div>
                <span>@{data.user.nickname}</span>
            </div>
            <form method="POST" action="/auth/logout">
                <button type="submit" class="logout-btn">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                        <polyline points="16 17 21 12 16 7"/>
                        <line x1="21" y1="12" x2="9" y2="12"/>
                    </svg>
                    Log out
                </button>
            </form>
        </div>
    </nav>
{/if}

{@render children()}

<style>
    nav {
        position: sticky;
        top: 0;
        z-index: 100;
        height: 56px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 28px;
        background: rgba(250, 249, 246, 0.9);
        backdrop-filter: blur(12px);
        border-bottom: 1px solid #e8e3dc;
    }

    .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
        color: #1c1917;
    }

    .brand-mark {
        width: 32px;
        height: 32px;
        border-radius: 9px;
        background: #f97316;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(249, 115, 22, 0.3);
        flex-shrink: 0;
    }

    .brand-name {
        font-size: 14px;
        font-weight: 700;
        letter-spacing: -0.3px;
    }

    .nav-right {
        display: flex;
        align-items: center;
        gap: 16px;
    }

    .user-chip {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 13px;
        color: #78716c;
    }

    .user-avatar {
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: #f97316;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 600;
    }

    .logout-btn {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 7px 14px;
        background: transparent;
        border: 1.5px solid #e8e3dc;
        border-radius: 8px;
        font-size: 13px;
        color: #78716c;
        cursor: pointer;
        font-family: inherit;
        transition: border-color 0.15s, color 0.15s;
    }

    .logout-btn:hover {
        border-color: #d6cfc4;
        color: #1c1917;
    }
</style>