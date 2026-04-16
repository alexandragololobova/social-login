<script lang="ts">
    import type { ActionData, PageData } from './$types';
    let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<div class="card">
    <h1>Login</h1>

    {#if form?.error}
        <p class="error">{form.error}</p>
    {/if}

    <form method="POST">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" required autocomplete="email" />

        <label for="password">Password</label>
        <input id="password" name="password" type="password" required autocomplete="current-password" />

        <button type="submit">Login</button>
    </form>

    {#if data.googleOAuthEnabled}
        <div class="divider">
            <span>or</span>
        </div>
        <a href="/auth/google" class="google-btn">
            Sign in with Google
        </a>
    {/if}

    <p class="switch">No account? <a href="/register">Register</a></p>
</div>

<style>
    .card {
        background: white;
        border-radius: 8px;
        padding: 2rem;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }

    h1 {
        margin: 0 0 1.5rem;
        font-size: 1.5rem;
        color: #1e293b;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    label {
        font-size: 0.875rem;
        font-weight: 500;
        color: #374151;
        margin-top: 0.5rem;
    }

    input {
        padding: 0.6rem 0.75rem;
        border: 1px solid #d1d5db;
        border-radius: 4px;
        font-size: 1rem;
        width: 100%;
        box-sizing: border-box;
    }

    input:focus {
        outline: none;
        border-color: #3b82f6;
        box-shadow: 0 0 0 2px rgba(59,130,246,0.2);
    }

    button {
        margin-top: 1rem;
        padding: 0.75rem;
        background: #1d4ed8;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 1rem;
        cursor: pointer;
        font-weight: 500;
    }

    button:hover { background: #1e40af; }

    .error {
        background: #fef2f2;
        color: #dc2626;
        padding: 0.75rem;
        border-radius: 4px;
        font-size: 0.875rem;
        margin-bottom: 1rem;
    }

    .divider {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin: 1.5rem 0;
        color: #9ca3af;
        font-size: 0.875rem;
    }

    .divider::before,
    .divider::after {
        content: '';
        flex: 1;
        height: 1px;
        background: #e5e7eb;
    }

    .google-btn {
        display: block;
        text-align: center;
        padding: 0.75rem;
        background: white;
        border: 1px solid #d1d5db;
        border-radius: 4px;
        color: #374151;
        text-decoration: none;
        font-weight: 500;
        font-size: 0.95rem;
    }

    .google-btn:hover { background: #f9fafb; }

    .switch {
        text-align: center;
        margin-top: 1.5rem;
        font-size: 0.875rem;
        color: #6b7280;
    }

    .switch a { color: #1d4ed8; }
</style>