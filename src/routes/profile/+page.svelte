<script lang="ts">
    import type { ActionData, PageData } from './$types';
    let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<div class="card">
    <h1>Your Profile</h1>

    <div class="info-row">
        <span class="label">Email</span>
        <span class="value">{data.user.email}</span>
    </div>

    <div class="info-row">
        <span class="label">Current Nickname</span>
        <span class="value">{data.user.nickname}</span>
    </div>

    <hr />

    <h2>Change Nickname</h2>
    <p class="hint">
        Only you can view and change your nickname.
        No other user can access this page.
    </p>

    {#if form?.error}
        <p class="error">{form.error}</p>
    {/if}

    <form method="POST">
        <label for="nickname">New Nickname</label>
        <input
            id="nickname"
            name="nickname"
            type="text"
            value={data.user.nickname}
            minlength="2"
            maxlength="48"
            required
        />
        <button type="submit">Save Nickname</button>
    </form>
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

    h2 {
        font-size: 1.1rem;
        color: #1e293b;
        margin: 1.5rem 0 0.5rem;
    }

    .info-row {
        display: flex;
        gap: 1rem;
        align-items: baseline;
        margin-bottom: 0.75rem;
    }

    .label {
        font-size: 0.8rem;
        font-weight: 600;
        color: #6b7280;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        min-width: 140px;
    }

    .value {
        color: #1e293b;
        font-size: 0.95rem;
    }

    hr {
        border: none;
        border-top: 1px solid #e5e7eb;
        margin: 1.5rem 0;
    }

    .hint {
        font-size: 0.85rem;
        color: #6b7280;
        margin-bottom: 1rem;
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
        margin-top: 0.75rem;
        padding: 0.75rem;
        background: #16a34a;
        color: white;
        border: none;
        border-radius: 4px;
        font-size: 1rem;
        cursor: pointer;
        font-weight: 500;
    }

    button:hover { background: #15803d; }

    .error {
        background: #fef2f2;
        color: #dc2626;
        padding: 0.75rem;
        border-radius: 4px;
        font-size: 0.875rem;
        margin-bottom: 1rem;
    }
</style>