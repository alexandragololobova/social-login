<script lang="ts">
    import type { ActionData, PageData } from './$types';
    let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<div class="card">
    <h1>Create Account</h1>

    {#if form?.error}
        <p class="error">{form.error}</p>
    {/if}

    <form method="POST">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" required
               value={form?.email ?? ''}
               placeholder="you@example.com"
               autocomplete="email" />

        <label for="nickname">Nickname</label>
        <input id="nickname" name="nickname" type="text"    required
               minlength="2" maxlength="48"
               value={form?.nickname ?? ''}
               placeholder="nickname"
               autocomplete="username" />

        <label for="password">Password</label>
        <input id="password" name="password" type="password" required
               autocomplete="new-password" />
        <small>Min 8 characters, uppercase, lowercase, number, special character</small>

        <button type="submit">Register</button>
    </form>

    <p class="switch">Already have an account? <a href="/login">Login</a></p>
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

    small {
        color: #6b7280;
        font-size: 0.75rem;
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

    button:hover {
        background: #1e40af;
    }

    .error {
        background: #fef2f2;
        color: #dc2626;
        padding: 0.75rem;
        border-radius: 4px;
        font-size: 0.875rem;
        margin-bottom: 1rem;
    }

    .switch {
        text-align: center;
        margin-top: 1.5rem;
        font-size: 0.875rem;
        color: #6b7280;
    }

    .switch a {
        color: #1d4ed8;
    }
</style>