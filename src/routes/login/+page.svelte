<script lang="ts">
    import type { ActionData, PageData } from './$types';
    let { data, form }: { data: PageData; form: ActionData } = $props();

    let showPassword = $state(false);
</script>

<div class="page">
    <div class="glow glow-1"></div>
    <div class="glow glow-2"></div>

    <div class="container">
        <div class="above-card">
            <div class="brand-mark">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                </svg>
            </div>
            <span class="brand-name">Social Login</span>
        </div>

        <h1>Sign in</h1>
        <p class="subtitle">Good to see you again.</p>

        <div class="card">
            {#if form?.error}
                <p class="error">{form.error}</p>
            {/if}

            {#if data.googleOAuthEnabled}
                <a href="/auth/google" class="google-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Continue with Google
                </a>

                <div class="divider">
                    <span>or</span>
                </div>
            {/if}

            <form method="POST">
                <div class="field">
                    <label for="email">Email</label>
                    <input id="email" name="email" type="email" required
                           placeholder="you@example.com"
                           autocomplete="email" />
                </div>

                <div class="field">
                    <label for="password">Password</label>
                    <div class="input-wrap">
                        <input id="password" name="password"
                               type={showPassword ? 'text' : 'password'}
                               required autocomplete="current-password" />
                        <button type="button" class="toggle" onclick={() => showPassword = !showPassword}>
                            {#if showPassword}
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                                    <line x1="1" y1="1" x2="23" y2="23"/>
                                </svg>
                            {:else}
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                    <circle cx="12" cy="12" r="3"/>
                                </svg>
                            {/if}
                        </button>
                    </div>
                </div>

                <button type="submit" class="submit-btn">Sign in</button>
            </form>
        </div>

        <p class="footer-link">No account? <a href="/register">Create one</a></p>
    </div>
</div>

<style>
    .page {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 48px 24px;
        position: relative;
        overflow: hidden;
    }

    .glow {
        position: fixed;
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
    }

    .glow-1 {
        width: 600px;
        height: 600px;
        top: -200px;
        left: -200px;
        background: radial-gradient(circle, rgba(251,191,36,0.06) 0%, transparent 70%);
    }

    .glow-2 {
        width: 500px;
        height: 500px;
        bottom: -150px;
        right: -150px;
        background: radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%);
    }

    .container {
        width: 100%;
        max-width: 420px;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        position: relative;
        z-index: 1;
    }

    .above-card {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 20px;
    }

    .brand-mark {
        width: 32px;
        height: 32px;
        border-radius: 9px;
        background: #f97316;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(249,115,22,0.3);
    }

    .brand-name {
        font-size: 15px;
        font-weight: 700;
        letter-spacing: -0.3px;
        color: #1c1917;
    }

    h1 {
        font-size: 32px;
        font-weight: 700;
        letter-spacing: -1px;
        color: #1c1917;
        margin-bottom: 6px;
    }

    .subtitle {
        font-size: 15px;
        color: #a8a29e;
        margin-bottom: 24px;
    }

    .card {
        width: 100%;
        background: #ffffff;
        border-radius: 18px;
        padding: 32px;
        border: 1px solid #e8e3dc;
        box-shadow: 0 2px 4px rgba(28,25,23,0.04), 0 12px 32px rgba(28,25,23,0.06);
    }

    .google-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: 100%;
        padding: 13px;
        background: #faf9f6;
        border: 1.5px solid #e8e3dc;
        border-radius: 10px;
        font-size: 15px;
        font-weight: 500;
        color: #1c1917;
        text-decoration: none;
        font-family: inherit;
        transition: background 0.15s, border-color 0.15s;
    }

    .google-btn:hover {
        background: #f5f0e8;
        border-color: #d6cfc4;
    }

    .divider {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 20px 0;
        color: #c4bcb3;
        font-size: 13px;
    }

    .divider::before,
    .divider::after {
        content: '';
        flex: 1;
        height: 1px;
        background: #ede9e3;
    }

    .field {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-bottom: 16px;
    }

    label {
        font-size: 13px;
        font-weight: 500;
        letter-spacing: -0.1px;
        color: #78716c;
    }

    input {
        width: 100%;
        padding: 11px 14px;
        background: #fdfcfa;
        border: 1.5px solid #e8e3dc;
        border-radius: 10px;
        font-size: 15px;
        font-family: inherit;
        color: #1c1917;
        outline: none;
        transition: border-color 0.15s, background 0.15s, box-shadow 0.15s;
    }

    input::placeholder {
        color: #a8a29e;
    }

    input:focus {
        background: #fff7ed;
        border-color: #f97316;
        box-shadow: 0 0 0 3px rgba(249,115,22,0.15);
    }

    .input-wrap {
        position: relative;
    }

    .input-wrap input {
        padding-right: 44px;
    }

    .toggle {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        background: none;
        border: none;
        cursor: pointer;
        color: #a8a29e;
        display: flex;
        align-items: center;
        padding: 4px;
    }

    .toggle:hover {
        color: #78716c;
    }

    .submit-btn {
        width: 100%;
        padding: 13px;
        background: #f97316;
        color: white;
        border: none;
        border-radius: 10px;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: -0.2px;
        font-family: inherit;
        cursor: pointer;
        margin-top: 4px;
        transition: background 0.15s;
    }

    .submit-btn:hover {
        background: #ea6c0a;
    }

    .error {
        background: #fef2f2;
        color: #ef4444;
        padding: 10px 14px;
        border-radius: 8px;
        font-size: 13px;
        margin-bottom: 16px;
    }

    .footer-link {
        margin-top: 20px;
        font-size: 14px;
        color: #78716c;
        width: 100%;
        text-align: center;
    }

    .footer-link a {
        color: #f97316;
        font-weight: 600;
        text-decoration: none;
    }

    .footer-link a:hover {
        text-decoration: underline;
    }
</style>