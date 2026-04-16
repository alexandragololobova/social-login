<script lang="ts">
	import '../app.css';
	import type { LayoutData } from './$types';
	
	let { data, children }: { data: LayoutData; children: any } = $props();
</script>

<nav>
    <a href="/" class="brand">Social Login Lab</a>
    <div class="nav-links">
        {#if data.user}
            <span>Hello, <strong>{data.user.nickname}</strong></span>
            <a href="/profile">Profile</a>
            <form method="POST" action="/auth/logout">
                <button type="submit">Logout</button>
            </form>
        {:else}
            <a href="/login">Login</a>
            <a href="/register">Register</a>
        {/if}
    </div>
</nav>

<main>
    {@render children()}
</main>

<style>
    nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1rem 2rem;
        background: #1e293b;
        color: white;
    }

    .brand {
        color: white;
        text-decoration: none;
        font-weight: 700;
        font-size: 1.1rem;
    }

    .nav-links {
        display: flex;
        align-items: center;
        gap: 1.5rem;
    }

    .nav-links a {
        color: #94a3b8;
        text-decoration: none;
    }

    .nav-links a:hover {
        color: white;
    }

    .nav-links button {
        background: #dc2626;
        color: white;
        border: none;
        padding: 0.4rem 1rem;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.9rem;
    }

    main {
        max-width: 480px;
        margin: 3rem auto;
        padding: 0 1rem;
    }
</style>
